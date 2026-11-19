const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

const TeamMember = sequelize.define("TeamMember", {
  teamId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM("Invited", "Accepted", "Declined", "Removed"),
    allowNull: false,
    defaultValue: "Invited"
  },
  joinedAt: {
    type: DataTypes.DATE
  },
}, {
  tableName: "team_members",
  timestamps: true,
  indexes: [
    { unique: true, fields: ["teamId", "userId"] }
  ]
});

module.exports = TeamMember;
