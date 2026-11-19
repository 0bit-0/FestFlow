const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

const Fest = sequelize.define("Fest", {
  institutionId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  tagline: {
    type: DataTypes.STRING(255)
  },
  description: {
    type: DataTypes.TEXT
  },
  startDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  endDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  registrationStartDate: {
    type: DataTypes.DATE
  },
  registrationEndDate: {
    type: DataTypes.DATE
  },
  location: {
    type: DataTypes.STRING(255)
  },
  bannerpath: {
    type: DataTypes.STRING(255)
  },
  logopath: {
    type: DataTypes.STRING(255)
  },
  contactEmail: {
    type: DataTypes.STRING(255)
  },
  contactPhone: {
    type: DataTypes.STRING(20)
  },
  // allow students of other institutions to register
  allowExternalParticipants: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  status: {
    type: DataTypes.ENUM("Draft", "Published", "Ongoing", "Completed", "Cancelled"),
    allowNull: false,
    defaultValue: "Draft"
  },
  createdBy: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
}, {
  tableName: "fests",
  timestamps: true,
  indexes: [
    { unique: true, fields: ["institutionId", "slug"] },
    { fields: ["status"] }
  ]
});

module.exports = Fest;
