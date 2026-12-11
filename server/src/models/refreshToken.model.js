const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

// Only the SHA-256 hash of the refresh token is stored, never the token itself
const RefreshToken = sequelize.define("RefreshToken", {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  tokenHash: {
    type: DataTypes.STRING(64),
    allowNull: false
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: false
  },
  revokedAt: {
    type: DataTypes.DATE,
    allowNull: true,
    defaultValue: null
  },
  // session info, useful for a "logged-in devices" screen later
  userAgent: {
    type: DataTypes.STRING(255)
  },
  ipAddress: {
    type: DataTypes.STRING(45)
  },
}, {
  tableName: "refresh_tokens",
  timestamps: true,
  indexes: [
    { fields: ["userId"] },
    { unique: true, fields: ["tokenHash"] }
  ]
});

module.exports = RefreshToken;