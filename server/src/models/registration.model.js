const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

// One registration per solo participant, or one per team (made by the team leader)
const Registration = sequelize.define("Registration", {
  eventId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  teamId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  registrationNo: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  amountDue: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  paymentStatus: {
    type: DataTypes.ENUM("NotRequired", "Pending", "Paid", "Refunded"),
    allowNull: false,
    defaultValue: "Pending"
  },
  status: {
    type: DataTypes.ENUM("Pending", "Confirmed", "Waitlisted", "Cancelled"),
    allowNull: false,
    defaultValue: "Pending"
  },
  isCheckedIn: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  checkedInAt: {
    type: DataTypes.DATE
  },
  checkedInBy: {
    type: DataTypes.INTEGER
  },
  cancelledAt: {
    type: DataTypes.DATE
  },
  cancelReason: {
    type: DataTypes.STRING(255)
  },
}, {
  tableName: "registrations",
  timestamps: true,
  indexes: [
    { unique: true, fields: ["eventId", "userId"] },
    { fields: ["status"] },
    { fields: ["paymentStatus"] }
  ]
});

module.exports = Registration;
