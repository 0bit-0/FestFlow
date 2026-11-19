const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

const Team = sequelize.define("Team", {
  eventId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  leaderId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  // code members use to join the team
  teamCode: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true
  },
  status: {
    type: DataTypes.ENUM("Forming", "Confirmed", "Disbanded"),
    allowNull: false,
    defaultValue: "Forming"
  },
}, {
  tableName: "teams",
  timestamps: true,
  indexes: [
    { unique: true, fields: ["eventId", "name"] }
  ]
});

module.exports = Team;
