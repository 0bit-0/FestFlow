const asyncHandler = require("../helpers/asyncHandler.js");
const authConfig = require("../settings/auth.config.js");
const { toSafeUser } = require("../helpers/user.helper.js");

const registerProvider = require("./providers/register.provider.js");
const loginProvider = require("./providers/login.provider.js");
const refreshTokenProvider = require("./providers/refreshToken.provider.js");
const { logoutProvider, logoutAllProvider } = require("./providers/logout.provider.js");
const verifyEmailProvider = require("./providers/verifyEmail.provider.js");
const resendVerificationProvider = require("./providers/resendVerification.provider.js");
const forgotPasswordProvider = require("./providers/forgotPassword.provider.js");
const resetPasswordProvider = require("./providers/resetPassword.provider.js");

const { cookieName } = authConfig.refreshToken;

// The refresh token travels in an httpOnly cookie, so JavaScript on the page can't read it
const baseCookieOptions = {
  httpOnly: true,
  secure: authConfig.cookie.secure,
  sameSite: authConfig.cookie.sameSite,
  path: authConfig.cookie.path,
};

const setRefreshCookie = (res, token, expiresAt) =>
  res.cookie(cookieName, token, { ...baseCookieOptions, expires: expiresAt });

const clearRefreshCookie = (res) => res.clearCookie(cookieName, baseCookieOptions);

const getMeta = (req) => ({ userAgent: req.get("user-agent"), ipAddress: req.ip });

const register = asyncHandler(async (req, res) => {
  const user = await registerProvider(req.body);
  res.status(201).json({
    message: "Registration successful. Please check your email to verify your account.",
    user,
  });
});

const login = asyncHandler(async (req, res) => {
  const result = await loginProvider(req.body, getMeta(req));
  setRefreshCookie(res, result.refreshToken, result.refreshExpiresAt);
  res.json({ accessToken: result.accessToken, user: result.user });
});

// On failure the cookie is left alone on purpose: with two tabs refreshing at once, the loser
// must not wipe the fresh cookie the winner just received.
const refresh = asyncHandler(async (req, res) => {
  const result = await refreshTokenProvider(req.cookies?.[cookieName], getMeta(req));
  setRefreshCookie(res, result.refreshToken, result.refreshExpiresAt);
  res.json({ accessToken: result.accessToken, user: result.user });
});

const logout = asyncHandler(async (req, res) => {
  await logoutProvider(req.cookies?.[cookieName]);
  clearRefreshCookie(res);
  res.json({ message: "Logged out" });
});

const logoutAll = asyncHandler(async (req, res) => {
  await logoutAllProvider(req.user.id);
  clearRefreshCookie(res);
  res.json({ message: "Logged out from all devices" });
});

const verifyEmail = asyncHandler(async (req, res) => {
  await verifyEmailProvider(req.body.token);
  res.json({ message: "Email verified. You can now log in." });
});

const resendVerification = asyncHandler(async (req, res) => {
  await resendVerificationProvider(req.body.email);
  res.json({ message: "If that account exists and is not verified yet, a new email has been sent." });
});

const forgotPassword = asyncHandler(async (req, res) => {
  await forgotPasswordProvider(req.body.email);
  res.json({ message: "If that email is registered, a reset link has been sent." });
});

const resetPassword = asyncHandler(async (req, res) => {
  await resetPasswordProvider(req.body);
  clearRefreshCookie(res);
  res.json({ message: "Password updated. Please log in with your new password." });
});

const me = asyncHandler(async (req, res) => {
  res.json({ user: toSafeUser(req.user) });
});

module.exports = {
  register,
  login,
  refresh,
  logout,
  logoutAll,
  verifyEmail,
  resendVerification,
  forgotPassword,
  resetPassword,
  me,
};