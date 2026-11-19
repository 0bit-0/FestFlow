const dotenv = require("dotenv");

// Load env first (must run before anything that reads process.env)
process.env.NODE_ENV = process.env.NODE_ENV || "development";
dotenv.config({ path: `.env.${process.env.NODE_ENV}` });

const express = require("express");
require("./models/associations.js"); // loads all models + relations

const sequelize = require("./db/sequelize.js"); // Sequelize instance
const createDatabaseIfNotExists = require("./db/createDatabase.js");
const configureApp = require("./settings/config.js");
const logger = require("./helpers/winston.helper.js");

const app = express();
const port = process.env.PORT || 3001;

// Middleware, routes, 404 and error handling all live in settings/config.js
configureApp(app);

let server;

// Connect DB and start server
(async () => {
  try {
    await createDatabaseIfNotExists(); // creates the DB on first run
    await sequelize.authenticate();

    // sync() is fine while building. Switch to migrations before going to production.
    if (process.env.NODE_ENV === "development") {
      await sequelize.sync();
    }

    server = app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  } catch (error) {
    logger.error("Database connection failed", { message: error.message });
    process.exit(1);
  }
})();

// Graceful shutdown: stop accepting requests, then close the DB pool
const shutdown = async (signal) => {
  logger.info(`${signal} received, shutting down`);
  if (server) server.close();
  await sequelize.close();
  process.exit(0);
};
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

process.on("unhandledRejection", (reason) => {
  logger.error("Unhandled promise rejection", { reason: String(reason) });
});