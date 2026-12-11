const { Op } = require("sequelize");
const { StatusCodes } = require("http-status-codes");
const sequelize = require("../../db/sequelize.js");
const User = require("../../models/user.model.js");
const Institution = require("../../models/institution.model.js");
const ApiError = require("../../helpers/ApiError.js");
const logger = require("../../helpers/winston.helper.js");
const { hashPassword } = require("../../helpers/password.helper.js");
const { toSafeUser } = require("../../helpers/user.helper.js");
const { sendVerificationEmail } = require("../../helpers/email.helper.js");
const issueEmailVerification = require("./issueEmailVerification.provider.js");

// Public sign-up always creates a Participant.
// Admins and coordinators are created by an authorised user in the users / institutions modules.
async function registerProvider(data) {
  const existing = await User.findAll({
    where: { [Op.or]: [{ email: data.email }, { username: data.username }] },
    attributes: ["email", "username"],
  });

  if (existing.length) {
    const details = [];
    if (existing.some((u) => u.email === data.email)) {
      details.push({ field: "email", message: "Email is already registered" });
    }
    if (existing.some((u) => u.username === data.username)) {
      details.push({ field: "username", message: "Username is already taken" });
    }
    throw new ApiError(StatusCodes.CONFLICT, "Account already exists", details);
  }

  if (data.institutionId) {
    const institution = await Institution.findOne({
      where: { id: data.institutionId, isActive: true },
    });
    if (!institution) {
      throw new ApiError(StatusCodes.BAD_REQUEST, "Institution not found", [
        { field: "institutionId", message: "Institution not found" },
      ]);
    }
  }

  const passwordHash = await hashPassword(data.password);

  const { user, verificationToken } = await sequelize.transaction(async (t) => {
    const created = await User.create(
      {
        ...data,
        password: passwordHash,
        userType: "Participant",
        isActive: true, // isActive is an admin on/off switch; email verification is tracked separately
        isEmailVerified: false,
      },
      { transaction: t }
    );
    const token = await issueEmailVerification(created.id, t);
    return { user: created, verificationToken: token };
  });

  // Send after commit. A mail failure must not fail the registration (user can request a resend).
  sendVerificationEmail(user, verificationToken).catch((err) =>
    logger.error("Failed to send verification email", { userId: user.id, message: err.message })
  );

  return toSafeUser(user);
}

module.exports = registerProvider;