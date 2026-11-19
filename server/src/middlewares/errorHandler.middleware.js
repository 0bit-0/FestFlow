const { StatusCodes } = require("http-status-codes");
const logger = require("../helpers/winston.helper.js");

// Unknown route
function notFoundHandler(req, res) {
  res
    .status(StatusCodes.NOT_FOUND)
    .json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Central error handler: every thrown / next(err) error ends up here
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  let statusCode = err.statusCode || err.status || StatusCodes.INTERNAL_SERVER_ERROR;
  let message = err.message || "Internal Server Error";
  let details = err.details;

  // Sequelize errors
  if (err.name === "SequelizeValidationError") {
    statusCode = StatusCodes.BAD_REQUEST;
    message = "Validation failed";
    details = err.errors.map((e) => ({ field: e.path, message: e.message }));
  } else if (err.name === "SequelizeUniqueConstraintError") {
    statusCode = StatusCodes.CONFLICT;
    message = "Duplicate value";
    details = err.errors.map((e) => ({ field: e.path, message: e.message }));
  } else if (err.name === "SequelizeForeignKeyConstraintError") {
    statusCode = StatusCodes.CONFLICT;
    message = "Related record not found or still in use";
  } else if (err.type === "entity.parse.failed") {
    // malformed JSON body
    statusCode = StatusCodes.BAD_REQUEST;
    message = "Invalid JSON in request body";
  }

  if (statusCode >= 500) {
    logger.error(err.message, { stack: err.stack, url: req.originalUrl, method: req.method });
    // never leak internals to the client in production
    if (process.env.NODE_ENV === "production") message = "Internal Server Error";
  }

  const body = { message };
  if (details) body.details = details;
  if (process.env.NODE_ENV === "development" && statusCode >= 500) body.stack = err.stack;

  res.status(statusCode).json(body);
}

module.exports = { notFoundHandler, errorHandler };
