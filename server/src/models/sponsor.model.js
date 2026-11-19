const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

const Sponsor = sequelize.define("Sponsor", {
  festId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  tier: {
    type: DataTypes.ENUM("Title", "Platinum", "Gold", "Silver", "Bronze", "Partner"),
    allowNull: false,
    defaultValue: "Partner"
  },
  logopath: {
    type: DataTypes.STRING(255)
  },
  websiteUrl: {
    type: DataTypes.STRING(255)
  },
  contactPerson: {
    type: DataTypes.STRING(150)
  },
  contactEmail: {
    type: DataTypes.STRING(255)
  },
  contactPhone: {
    type: DataTypes.STRING(20)
  },
  sponsorshipAmount: {
    type: DataTypes.DECIMAL(12, 2)
  },
  displayOrder: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
}, {
  tableName: "sponsors",
  timestamps: true
});

module.exports = Sponsor;
