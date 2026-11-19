const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

const Institution = sequelize.define("Institution", {
  name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  institutionType: {
    type: DataTypes.ENUM("School", "College", "University", "Other"),
    allowNull: false,
    defaultValue: "College"
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING(20)
  },
  website: {
    type: DataTypes.STRING(255)
  },
  address: {
    type: DataTypes.TEXT
  },
  city: {
    type: DataTypes.STRING(100)
  },
  state: {
    type: DataTypes.STRING(100)
  },
  country: {
    type: DataTypes.STRING(100),
    defaultValue: "India"
  },
  pincode: {
    type: DataTypes.STRING(10)
  },
  logopath: {
    type: DataTypes.STRING(255)
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
}, {
  tableName: "institutions",
  timestamps: true
});

module.exports = Institution;
