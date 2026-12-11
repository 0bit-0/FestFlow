const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

// Only the SHA-256 hash of the emailed token is stored
const EmailVerification = sequelize.define("EmailVerification", {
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
}, {
  tableName: "email_verifications",
  timestamps: true,
  indexes: [
    { fields: ["userId"] },
    { unique: true, fields: ["tokenHash"] }
  ]
});

module.exports = EmailVerification;