const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

const Event = sequelize.define("Event", {
  festId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  venueId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  // e.g. Technical, Cultural, Sports, Literary
  category: {
    type: DataTypes.STRING(100)
  },
  description: {
    type: DataTypes.TEXT
  },
  rules: {
    type: DataTypes.TEXT
  },
  prizeDetails: {
    type: DataTypes.TEXT
  },
  imagepath: {
    type: DataTypes.STRING(255)
  },

  participationType: {
    type: DataTypes.ENUM("Solo", "Team"),
    allowNull: false,
    defaultValue: "Solo"
  },
  minTeamSize: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1
  },
  maxTeamSize: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1
  },
  maxParticipants: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  registrationFee: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },

  startTime: {
    type: DataTypes.DATE,
    allowNull: false
  },
  endTime: {
    type: DataTypes.DATE,
    allowNull: false
  },
  registrationDeadline: {
    type: DataTypes.DATE
  },

  // leaderboard points
  pointsFirst: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 10
  },
  pointsSecond: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 7
  },
  pointsThird: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 5
  },
  pointsParticipation: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },

  status: {
    type: DataTypes.ENUM("Draft", "Open", "Closed", "Ongoing", "Completed", "Cancelled"),
    allowNull: false,
    defaultValue: "Draft"
  },
  createdBy: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
}, {
  tableName: "events",
  timestamps: true,
  indexes: [
    { unique: true, fields: ["festId", "slug"] },
    { fields: ["status"] },
    { fields: ["category"] }
  ]
});

module.exports = Event;
