const RefreshToken = require("../../models/refreshToken.model.js");
const { hashToken } = require("../../helpers/token.helper.js");

// Logout this device only
async function logoutProvider(rawToken) {
  if (!rawToken) return;
  await RefreshToken.update(
    { revokedAt: new Date() },
    { where: { tokenHash: hashToken(rawToken), revokedAt: null } }
  );
}

// Logout every device of the user
async function logoutAllProvider(userId) {
  await RefreshToken.update({ revokedAt: new Date() }, { where: { userId, revokedAt: null } });
}

module.exports = { logoutProvider, logoutAllProvider };