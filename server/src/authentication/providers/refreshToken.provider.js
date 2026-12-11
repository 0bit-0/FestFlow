const { StatusCodes } = require("http-status-codes");
const RefreshToken = require("../../models/refreshToken.model.js");
const User = require("../../models/user.model.js");
const ApiError = require("../../helpers/ApiError.js");
const { hashToken, signAccessToken } = require("../../helpers/token.helper.js");
const { toSafeUser } = require("../../helpers/user.helper.js");
const issueRefreshToken = require("./issueRefreshToken.provider.js");

// A just-rotated token reused within this window is treated as a double request
// (two browser tabs refreshing together), not as theft.
const REUSE_GRACE_MS = 10 * 1000;

const unauthorized = (message) => new ApiError(StatusCodes.UNAUTHORIZED, message, { code: "REFRESH_INVALID" });

// Refresh token rotation: every refresh returns a NEW refresh token and revokes the old one
async function refreshTokenProvider(rawToken, meta) {
  if (!rawToken) throw unauthorized("Refresh token missing");

  const stored = await RefreshToken.findOne({ where: { tokenHash: hashToken(rawToken) } });
  if (!stored) throw unauthorized("Invalid refresh token");

  if (stored.revokedAt) {
    // An already-used token is being presented again: it may have been stolen.
    // Revoke every session of this user so the thief (and the owner) must log in again.
    if (Date.now() - stored.revokedAt.getTime() > REUSE_GRACE_MS) {
      await RefreshToken.update(
        { revokedAt: new Date() },
        { where: { userId: stored.userId, revokedAt: null } }
      );
    }
    throw unauthorized("Refresh token is no longer valid. Please log in again.");
  }

  if (stored.expiresAt < new Date()) throw unauthorized("Refresh token expired. Please log in again.");

  const user = await User.findByPk(stored.userId);
  if (!user || !user.isActive) throw unauthorized("Account not found or deactivated");

  // Atomic revoke: if two requests race, only one gets count === 1
  const [count] = await RefreshToken.update(
    { revokedAt: new Date() },
    { where: { id: stored.id, revokedAt: null } }
  );
  if (count === 0) throw unauthorized("Refresh token is no longer valid. Please log in again.");

  const next = await issueRefreshToken(user.id, meta);

  return {
    accessToken: signAccessToken(user),
    refreshToken: next.token,
    refreshExpiresAt: next.expiresAt,
    user: toSafeUser(user),
  };
}

module.exports = refreshTokenProvider;