const sequelize = require("../db/sequelize.js");

const Institution = require("./institution.model.js");
const User = require("./user.model.js");
const Fest = require("./fest.model.js");
const Venue = require("./venue.model.js");
const Event = require("./event.model.js");
const EventCoordinator = require("./eventCoordinator.model.js");
const Team = require("./team.model.js");
const TeamMember = require("./teamMember.model.js");
const Registration = require("./registration.model.js");
const Payment = require("./payment.model.js");
const Ticket = require("./ticket.model.js");
const Result = require("./result.model.js");
const Certificate = require("./certificate.model.js");
const Sponsor = require("./sponsor.model.js");
const RefreshToken = require("./refreshToken.model.js");
const EmailVerification = require("./emailVerification.model.js");

// Institution (tenant) owns users, fests and venues
Institution.hasMany(User, { foreignKey: "institutionId" });
User.belongsTo(Institution, { foreignKey: "institutionId" });

Institution.hasMany(Fest, { foreignKey: "institutionId" });
Fest.belongsTo(Institution, { foreignKey: "institutionId" });

Institution.hasMany(Venue, { foreignKey: "institutionId" });
Venue.belongsTo(Institution, { foreignKey: "institutionId" });

User.hasMany(Fest, { foreignKey: "createdBy", as: "createdFests" });
Fest.belongsTo(User, { foreignKey: "createdBy", as: "creator" });

// Fest -> Events
Fest.hasMany(Event, { foreignKey: "festId" });
Event.belongsTo(Fest, { foreignKey: "festId" });

Venue.hasMany(Event, { foreignKey: "venueId" });
Event.belongsTo(Venue, { foreignKey: "venueId" });

// Event coordinators / volunteers
Event.hasMany(EventCoordinator, { foreignKey: "eventId" });
EventCoordinator.belongsTo(Event, { foreignKey: "eventId" });
User.hasMany(EventCoordinator, { foreignKey: "userId" });
EventCoordinator.belongsTo(User, { foreignKey: "userId" });

// Teams
Event.hasMany(Team, { foreignKey: "eventId" });
Team.belongsTo(Event, { foreignKey: "eventId" });
User.hasMany(Team, { foreignKey: "leaderId", as: "ledTeams" });
Team.belongsTo(User, { foreignKey: "leaderId", as: "leader" });

Team.hasMany(TeamMember, { foreignKey: "teamId" });
TeamMember.belongsTo(Team, { foreignKey: "teamId" });
User.hasMany(TeamMember, { foreignKey: "userId" });
TeamMember.belongsTo(User, { foreignKey: "userId" });

// Registrations
Event.hasMany(Registration, { foreignKey: "eventId" });
Registration.belongsTo(Event, { foreignKey: "eventId" });
User.hasMany(Registration, { foreignKey: "userId" });
Registration.belongsTo(User, { foreignKey: "userId" });
Team.hasOne(Registration, { foreignKey: "teamId" });
Registration.belongsTo(Team, { foreignKey: "teamId" });

// Payments
Fest.hasMany(Payment, { foreignKey: "festId" });
Payment.belongsTo(Fest, { foreignKey: "festId" });
User.hasMany(Payment, { foreignKey: "userId" });
Payment.belongsTo(User, { foreignKey: "userId" });
Registration.hasMany(Payment, { foreignKey: "registrationId" });
Payment.belongsTo(Registration, { foreignKey: "registrationId" });
Ticket.hasMany(Payment, { foreignKey: "ticketId" });
Payment.belongsTo(Ticket, { foreignKey: "ticketId" });
User.hasMany(Payment, { foreignKey: "collectedBy", as: "collectedPayments" });
Payment.belongsTo(User, { foreignKey: "collectedBy", as: "collector" });

// Tickets
Fest.hasMany(Ticket, { foreignKey: "festId" });
Ticket.belongsTo(Fest, { foreignKey: "festId" });
Event.hasMany(Ticket, { foreignKey: "eventId" });
Ticket.belongsTo(Event, { foreignKey: "eventId" });
User.hasMany(Ticket, { foreignKey: "userId" });
Ticket.belongsTo(User, { foreignKey: "userId" });
Registration.hasMany(Ticket, { foreignKey: "registrationId" });
Ticket.belongsTo(Registration, { foreignKey: "registrationId" });

// Results
Event.hasMany(Result, { foreignKey: "eventId" });
Result.belongsTo(Event, { foreignKey: "eventId" });
Registration.hasOne(Result, { foreignKey: "registrationId" });
Result.belongsTo(Registration, { foreignKey: "registrationId" });
User.hasMany(Result, { foreignKey: "declaredBy", as: "declaredResults" });
Result.belongsTo(User, { foreignKey: "declaredBy", as: "declarer" });

// Certificates
Fest.hasMany(Certificate, { foreignKey: "festId" });
Certificate.belongsTo(Fest, { foreignKey: "festId" });
Event.hasMany(Certificate, { foreignKey: "eventId" });
Certificate.belongsTo(Event, { foreignKey: "eventId" });
User.hasMany(Certificate, { foreignKey: "userId" });
Certificate.belongsTo(User, { foreignKey: "userId" });
Registration.hasMany(Certificate, { foreignKey: "registrationId" });
Certificate.belongsTo(Registration, { foreignKey: "registrationId" });

// Sponsors
Fest.hasMany(Sponsor, { foreignKey: "festId" });
Sponsor.belongsTo(Fest, { foreignKey: "festId" });

// Auth tokens (deleted automatically when the user is deleted)
User.hasMany(RefreshToken, { foreignKey: "userId", onDelete: "CASCADE" });
RefreshToken.belongsTo(User, { foreignKey: "userId" });

User.hasMany(EmailVerification, { foreignKey: "userId", onDelete: "CASCADE" });
EmailVerification.belongsTo(User, { foreignKey: "userId" });

module.exports = {
  sequelize,
  Institution,
  User,
  Fest,
  Venue,
  Event,
  EventCoordinator,
  Team,
  TeamMember,
  Registration,
  Payment,
  Ticket,
  Result,
  Certificate,
  Sponsor,
  RefreshToken,
  EmailVerification
};