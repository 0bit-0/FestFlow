const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

const Certificate = sequelize.define("Certificate", {
  festId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  eventId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  // recipient
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  registrationId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  certificateNo: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  certificateType: {
    type: DataTypes.ENUM("Participation", "Winner", "Coordinator", "Volunteer", "Appreciation"),
    allowNull: false,
    defaultValue: "Participation"
  },
  position: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  filepath: {
    type: DataTypes.STRING(255)
  },
  issuedBy: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  issuedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
}, {
  tableName: "certificates",
  timestamps: true,
  indexes: [
    { fields: ["userId"] },
    { fields: ["eventId"] }
  ]
});

module.exports = Certificate;
