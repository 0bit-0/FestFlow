const EmailVerification = require("../../models/emailVerification.model.js");
const { generateRandomToken, hashToken } = require("../../helpers/token.helper.js");
const authConfig = require("../../settings/auth.config.js");

// Replaces any older verification token of the user and returns the RAW token to email
async function issueEmailVerification(userId, transaction) {
  await EmailVerification.destroy({ where: { userId }, transaction });

  const token = generateRandomToken();
  await EmailVerification.create(
    {
      userId,
      tokenHash: hashToken(token),
      expiresAt: new Date(Date.now() + authConfig.emailVerification.hours * 60 * 60 * 1000),
    },
    { transaction }
  );

  return token;
}

module.exports = issueEmailVerification;