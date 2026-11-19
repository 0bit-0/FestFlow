const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

const Result = sequelize.define("Result", {
  eventId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  // covers both solo participants and teams (registration holds teamId)
  registrationId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  position: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  score: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true
  },
  points: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  remarks: {
    type: DataTypes.STRING(255)
  },
  declaredBy: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  isPublished: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  publishedAt: {
    type: DataTypes.DATE
  },
}, {
  tableName: "results",
  timestamps: true,
  indexes: [
    { unique: true, fields: ["eventId", "registrationId"] },
    { fields: ["eventId", "position"] }
  ]
});

module.exports = Result;
