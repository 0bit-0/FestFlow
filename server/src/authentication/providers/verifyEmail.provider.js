const { StatusCodes } = require("http-status-codes");
const sequelize = require("../../db/sequelize.js");
const User = require("../../models/user.model.js");
const EmailVerification = require("../../models/emailVerification.model.js");
const ApiError = require("../../helpers/ApiError.js");
const { hashToken } = require("../../helpers/token.helper.js");

async function verifyEmailProvider(rawToken) {
  const record = await EmailVerification.findOne({ where: { tokenHash: hashToken(rawToken) } });

  if (!record || record.expiresAt < new Date()) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Verification link is invalid or has expired", {
      code: "VERIFICATION_INVALID",
    });
  }

  await sequelize.transaction(async (t) => {
    await User.update({ isEmailVerified: true }, { where: { id: record.userId }, transaction: t });
    await EmailVerification.destroy({ where: { userId: record.userId }, transaction: t });
  });
}

module.exports = verifyEmailProvider;