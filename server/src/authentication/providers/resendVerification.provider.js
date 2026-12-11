const User = require("../../models/user.model.js");
const EmailVerification = require("../../models/emailVerification.model.js");
const logger = require("../../helpers/winston.helper.js");
const { sendVerificationEmail } = require("../../helpers/email.helper.js");
const authConfig = require("../../settings/auth.config.js");
const issueEmailVerification = require("./issueEmailVerification.provider.js");

// Always finishes silently, so the endpoint can't be used to find out which emails are registered
async function resendVerificationProvider(email) {
  const user = await User.findOne({ where: { email } });
  if (!user || !user.isActive || user.isEmailVerified) return;

  // Cooldown: ignore requests while a fresh email is still on its way
  const latest = await EmailVerification.findOne({
    where: { userId: user.id },
    order: [["createdAt", "DESC"]],
  });
  const cooldownMs = authConfig.emailVerification.resendCooldownSeconds * 1000;
  if (latest && Date.now() - latest.createdAt.getTime() < cooldownMs) return;

  const token = await issueEmailVerification(user.id);
  sendVerificationEmail(user, token).catch((err) =>
    logger.error("Failed to send verification email", { userId: user.id, message: err.message })
  );
}

module.exports = resendVerificationProvider;