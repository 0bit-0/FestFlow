const RefreshToken = require("../../models/refreshToken.model.js");
const { generateRandomToken, hashToken } = require("../../helpers/token.helper.js");
const authConfig = require("../../settings/auth.config.js");

// Creates a refresh token row and returns the RAW token (sent to the client once, never stored)
async function issueRefreshToken(userId, meta = {}) {
  const token = generateRandomToken();
  const expiresAt = new Date(Date.now() + authConfig.refreshToken.days * 24 * 60 * 60 * 1000);

  await RefreshToken.create({
    userId,
    tokenHash: hashToken(token),
    expiresAt,
    userAgent: meta.userAgent ? meta.userAgent.slice(0, 255) : null,
    ipAddress: meta.ipAddress || null,
  });

  return { token, expiresAt };
}

module.exports = issueRefreshToken;