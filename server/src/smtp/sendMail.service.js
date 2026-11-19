const transporter = require("./config/mail.config.js");

async function sendMail({ to, subject, html }) {
  return transporter.sendMail({
    from: `"CB" <${process.env.SMTP_EMAIL}>`,
    to,
    subject,
    html,
  });
}

module.exports = sendMail;
