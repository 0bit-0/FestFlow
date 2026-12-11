const User = require("../../models/user.model.js");
const logger = require("../../helpers/winston.helper.js");
const { generateRandomToken, hashToken } = require("../../helpers/token.helper.js");
const { sendPasswordResetEmail } = require("../../helpers/email.helper.js");
const authConfig = require("../../settings/auth.config.js");

// Always finishes silently (no hint whether the email exists)
async function forgotPasswordProvider(email) {
  const user = await User.findOne({ where: { email } });
  if (!user || !user.isActive) return;

  const token = generateRandomToken();
  await user.update({
    resetToken: hashToken(token), // only the hash is stored
    resetTokenExpiry: new Date(Date.now() + authConfig.passwordReset.minutes * 60 * 1000),
  });

  sendPasswordResetEmail(user, token).catch((err) =>
    logger.error("Failed to send password reset email", { userId: user.id, message: err.message })
  );
}

module.exports = forgotPasswordProvider;