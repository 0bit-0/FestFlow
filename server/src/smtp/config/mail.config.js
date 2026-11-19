const nodemailer = require("nodemailer");

if (!process.env.SMTP_EMAIL || !process.env.SMTP_PASSWORD) {
  console.error("SMTP_EMAIL:", process.env.SMTP_EMAIL);
  console.error("SMTP_PASSWORD:", process.env.SMTP_PASSWORD);
  throw new Error("SMTP_EMAIL and SMTP_PASSWORD must be defined in environment variables");
}

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",     // or your SMTP host
  port: 587,
  secure: false,              // true for 465
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD,
  },
});

transporter.verify((error) => {
  if (error) {
    console.error("Mail transporter failed:", error.message);
  } else {
    console.log("Mail transporter is ready");
  }
});

module.exports = transporter;
