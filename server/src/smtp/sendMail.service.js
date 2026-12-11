const transporter = require("./config/mail.config.js");

// text is optional but recommended: it's the fallback for clients that don't show HTML
async function sendMail({ to, subject, html, text }) {
  return transporter.sendMail({
    from: `"${process.env.MAIL_FROM_NAME || "FestFlow"}" <${process.env.SMTP_EMAIL}>`,
    to,
    subject,
    html,
    text,
  });
}

module.exports = sendMail;