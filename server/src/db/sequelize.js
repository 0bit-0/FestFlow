const { Sequelize } = require("sequelize");

// Fail fast with a clear message if the env file is incomplete
const requiredEnv = ["DB_NAME", "DB_USER", "DB_HOST"];
const missing = requiredEnv.filter((key) => !process.env[key]);
if (missing.length) {
  throw new Error(`Missing required DB env variables: ${missing.join(", ")}`);
}

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    dialect: "mysql",

    // set DB_LOGGING=true in .env.development to see SQL queries
    logging: process.env.DB_LOGGING === "true" ? console.log : false,

    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },

    // utf8mb4 so names, emojis and regional-language text store correctly
    define: {
      charset: "utf8mb4",
      collate: "utf8mb4_unicode_ci",
    },
  }
);

module.exports = sequelize;