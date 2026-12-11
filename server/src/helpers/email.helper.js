const logger = require("./winston.helper.js");
const authConfig = require("../settings/auth.config.js");

// Uses the project's smtp module (src/smtp). Loaded only when SMTP is configured, because
// mail.config.js throws when SMTP_EMAIL / SMTP_PASSWORD are missing.
const smtpConfigured = Boolean(process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD);
const sendMail = smtpConfigured ? require("../smtp/sendMail.service.js") : null;

// User-supplied values (like a first name) must never be inserted into HTML unescaped
const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

async function sendEmail({ to, subject, text, html }) {
  // No SMTP in .env: in development print the mail (with its link) to the console instead
  if (!sendMail) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`\n--- EMAIL (SMTP not configured) ---\nTo: ${to}\nSubject: ${subject}\n${text}\n-----------------------------------\n`);
    } else {
      logger.warn("SMTP is not configured, email was not sent", { to, subject });
    }
    return;
  }

  await sendMail({ to, subject, text, html });
}

async function sendVerificationEmail(user, token) {
  const link = `${authConfig.clientUrl}/verify-email?token=${token}`;
  const hours = authConfig.emailVerification.hours;
  const name = escapeHtml(user.firstname);

  await sendEmail({
    to: user.email,
    subject: "Verify your FestFlow email",
    text: `Hi ${user.firstname},\n\nVerify your email by opening this link (valid for ${hours} hours):\n${link}\n\nIf you didn't create this account, ignore this email.`,
    html: `<p>Hi ${name},</p><p>Verify your email by clicking the button below (valid for ${hours} hours).</p><p><a href="${link}" style="background:#4f46e5;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none">Verify email</a></p><p>Or paste this link in your browser:<br>${link}</p><p>If you didn't create this account, ignore this email.</p>`,
  });
}

async function sendPasswordResetEmail(user, token) {
  const link = `${authConfig.clientUrl}/reset-password?token=${token}`;
  const minutes = authConfig.passwordReset.minutes;
  const name = escapeHtml(user.firstname);

  await sendEmail({
    to: user.email,
    subject: "Reset your FestFlow password",
    text: `Hi ${user.firstname},\n\nReset your password using this link (valid for ${minutes} minutes):\n${link}\n\nIf you didn't ask for this, ignore this email.`,
    html: `<p>Hi ${name},</p><p>Reset your password using the button below (valid for ${minutes} minutes).</p><p><a href="${link}" style="background:#4f46e5;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none">Reset password</a></p><p>Or paste this link in your browser:<br>${link}</p><p>If you didn't ask for this, ignore this email.</p>`,
  });
}

module.exports = { sendEmail, sendVerificationEmail, sendPasswordResetEmail };