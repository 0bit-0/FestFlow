const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

const EventCoordinator = sequelize.define("EventCoordinator", {
  eventId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  role: {
    type: DataTypes.ENUM("Head", "Coordinator", "Volunteer"),
    allowNull: false,
    defaultValue: "Volunteer"
  },
}, {
  tableName: "event_coordinators",
  timestamps: true,
  indexes: [
    { unique: true, fields: ["eventId", "userId"] }
  ]
});

module.exports = EventCoordinator;
