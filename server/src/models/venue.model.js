const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

const Venue = sequelize.define("Venue", {
  institutionId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  location: {
    type: DataTypes.STRING(255)
  },
  capacity: {
    type: DataTypes.INTEGER
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
}, {
  tableName: "venues",
  timestamps: true
});

module.exports = Venue;
