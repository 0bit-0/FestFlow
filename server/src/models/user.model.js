const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

const User = sequelize.define("User", {
  // null for SuperAdmin and for participants from outside institutions
  institutionId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  username: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  firstname: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  lastname: {
    type: DataTypes.STRING(100)
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true
  },
  phone: {
    type: DataTypes.STRING(20)
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false
  },

  userType: {
    type: DataTypes.ENUM("SuperAdmin", "InstitutionAdmin", "Coordinator", "Participant"),
    allowNull: false,
    defaultValue: "Participant"
  },

  gender: {
    type: DataTypes.ENUM("Male", "Female", "Other")
  },
  dob: {
    type: DataTypes.DATEONLY
  },

  // student details
  enrollmentNo: {
    type: DataTypes.STRING(50)
  },
  department: {
    type: DataTypes.STRING(100)
  },
  course: {
    type: DataTypes.STRING(100)
  },
  yearOfStudy: {
    type: DataTypes.STRING(20)
  },
  // for participants coming from another institution
  externalInstitutionName: {
    type: DataTypes.STRING(200)
  },

  resetToken: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  resetTokenExpiry: {
    type: DataTypes.DATE,
    allowNull: true,
  },

  imagepath: {
    type: DataTypes.STRING(255)
  },

  isEmailVerified: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  lastLoginAt: {
    type: DataTypes.DATE
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },

}, {
  tableName: "users",
  timestamps: true,
  indexes: [
    { fields: ["institutionId"] },
    { fields: ["userType"] }
  ]
});

module.exports = User;
