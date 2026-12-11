const nodemailer = require("nodemailer");
const logger = require("../../helpers/winston.helper.js");

const missing = ["SMTP_EMAIL", "SMTP_PASSWORD"].filter((key) => !process.env[key]);
if (missing.length) {
  // only the variable NAMES are printed, never their values
  throw new Error(`Missing SMTP env variables: ${missing.join(", ")}`);
}

const port = Number(process.env.SMTP_PORT) || 587;

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com", // change SMTP_HOST to use Brevo, SES, Resend, etc.
  port,
  secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD, // for Gmail this must be an App Password
  },
});

// Checks the SMTP login once at startup. Only logs, never crashes the server.
transporter.verify((error) => {
  if (error) {
    logger.error("Mail transporter failed", { message: error.message });
  } else {
    logger.info("Mail transporter is ready");
  }
});

module.exports = transporter;