const bcrypt = require("bcryptjs");
const authConfig = require("../settings/auth.config.js");

// Compared against when the user doesn't exist, so login takes the same time either way
const DUMMY_HASH = bcrypt.hashSync("festflow-dummy-password", authConfig.bcryptRounds);

const hashPassword = (plain) => bcrypt.hash(plain, authConfig.bcryptRounds);

const comparePassword = (plain, hash) => bcrypt.compare(plain, hash || DUMMY_HASH);

module.exports = { hashPassword, comparePassword };