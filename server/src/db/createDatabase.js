const mysql = require("mysql2/promise"); // installed automatically with Sequelize's mysql dialect
const logger = require("../helpers/winston.helper.js");

// Creates the database if it doesn't exist yet.
// Connects to the MySQL server WITHOUT selecting a database, runs CREATE DATABASE IF NOT EXISTS.
async function createDatabaseIfNotExists() {
  const { DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, NODE_ENV, DB_AUTO_CREATE } = process.env;

  // Hosted / production databases usually don't give the app user CREATE rights,
  // so auto-create runs outside production, or when DB_AUTO_CREATE=true is set.
  const enabled = DB_AUTO_CREATE ? DB_AUTO_CREATE === "true" : NODE_ENV !== "production";
  if (!enabled) return;

  // Identifiers can't be parameterised, so only allow safe characters
  if (!/^[A-Za-z0-9_]+$/.test(DB_NAME)) {
    throw new Error("DB_NAME may only contain letters, numbers and underscores");
  }

  const connection = await mysql.createConnection({
    host: DB_HOST,
    port: Number(DB_PORT) || 3306,
    user: DB_USER,
    password: DB_PASSWORD,
  });

  try {
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    logger.info(`Database "${DB_NAME}" is ready`);
  } finally {
    await connection.end();
  }
}

module.exports = createDatabaseIfNotExists;
