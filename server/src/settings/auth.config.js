// All auth-related settings in one place (values come from .env.<NODE_ENV>)
if (!process.env.JWT_ACCESS_SECRET) {
  throw new Error("Missing JWT_ACCESS_SECRET in env file");
}

const isProduction = process.env.NODE_ENV === "production";

module.exports = {
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES || "15m",
  },
  refreshToken: {
    days: Number(process.env.REFRESH_TOKEN_DAYS) || 7,
    cookieName: "festflow_rt",
  },
  emailVerification: {
    hours: Number(process.env.EMAIL_VERIFY_HOURS) || 24,
    resendCooldownSeconds: 60,
  },
  passwordReset: {
    minutes: Number(process.env.RESET_TOKEN_MINUTES) || 30,
  },
  cookie: {
    // browsers only accept SameSite=None together with Secure
    secure: process.env.COOKIE_SECURE ? process.env.COOKIE_SECURE === "true" : isProduction,
    sameSite: process.env.COOKIE_SAMESITE || "lax",
    path: "/api/v1/auth", // refresh cookie is only sent to auth routes
  },
  bcryptRounds: 12,
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
};