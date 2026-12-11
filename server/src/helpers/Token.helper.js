const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const authConfig = require("../settings/auth.config.js");

// Short-lived JWT sent as "Authorization: Bearer <token>"
function signAccessToken(user) {
  return jwt.sign(
    { userType: user.userType, institutionId: user.institutionId ?? null },
    authConfig.jwt.accessSecret,
    {
      subject: String(user.id),
      expiresIn: authConfig.jwt.accessExpiresIn,
      algorithm: "HS256",
    }
  );
}

function verifyAccessToken(token) {
  return jwt.verify(token, authConfig.jwt.accessSecret, { algorithms: ["HS256"] });
}

// Random token for refresh / email verification / password reset (64 hex chars)
function generateRandomToken() {
  return crypto.randomBytes(32).toString("hex");
}

// What we store in the DB (64 hex chars, fits STRING(64))
function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

module.exports = { signAccessToken, verifyAccessToken, generateRandomToken, hashToken };