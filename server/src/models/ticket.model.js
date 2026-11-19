const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

// Entry tickets: participants get one after registration, visitors can buy passes
const Ticket = sequelize.define("Ticket", {
  festId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  eventId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  registrationId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  ticketCode: {
    type: DataTypes.STRING(60),
    allowNull: false,
    unique: true
  },
  ticketType: {
    type: DataTypes.ENUM("Participant", "Visitor", "FestPass", "Complimentary"),
    allowNull: false,
    defaultValue: "Participant"
  },
  holderName: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  holderEmail: {
    type: DataTypes.STRING(255)
  },
  holderPhone: {
    type: DataTypes.STRING(20)
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  status: {
    type: DataTypes.ENUM("Pending", "Valid", "Used", "Cancelled"),
    allowNull: false,
    defaultValue: "Pending"
  },
  usedAt: {
    type: DataTypes.DATE
  },
  scannedBy: {
    type: DataTypes.INTEGER
  },
}, {
  tableName: "tickets",
  timestamps: true,
  indexes: [
    { fields: ["festId"] },
    { fields: ["status"] }
  ]
});

module.exports = Ticket;
