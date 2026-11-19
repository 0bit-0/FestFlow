const expressWinston = require("express-winston");
const logger = require("../helpers/winston.helper.js");

const expressWinstonLogger = expressWinston.logger({
  winstonInstance: logger,
  meta: true, // include request / response metadata
  msg: "HTTP {{req.method}} {{req.url}} responded with {{res.statusCode}} in {{res.responseTime}}ms",
  expressFormat: false, // when true, express-winston ignores `msg` above
  colorize: true,
  // never write tokens or cookies into the logs
  headerBlacklist: ["authorization", "cookie", "set-cookie"],
  // don't log noise
  ignoreRoute: (req) => req.url.startsWith("/api-docs") || req.url === "/health",
});

module.exports = expressWinstonLogger;
