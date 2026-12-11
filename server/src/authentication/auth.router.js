const express = require("express");
const rateLimit = require("express-rate-limit");
const { StatusCodes } = require("http-status-codes");

const ApiError = require("../helpers/ApiError.js");
const validate = require("../middlewares/validate.middleware.js");
const { authenticate } = require("../middlewares/auth.middleware.js");
const controller = require("./auth.controller.js");

const { registerValidator } = require("./validators/register.validator.js");
const loginValidator = require("./validators/login.validator.js");
const verifyEmailValidator = require("./validators/verifyEmail.validator.js");
const resendVerificationValidator = require("./validators/resendVerification.validator.js");
const forgotPasswordValidator = require("./validators/forgotPassword.validator.js");
const resetPasswordValidator = require("./validators/resetPassword.validator.js");

const router = express.Router();

// Slows down password guessing and email spam
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: process.env.NODE_ENV === "production" ? 20 : 200,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next) =>
    next(new ApiError(StatusCodes.TOO_MANY_REQUESTS, "Too many attempts. Please try again later.")),
});

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Registration, login, tokens, email verification and password reset
 */

/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register a participant account (sends a verification email)
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [firstname, username, email, password]
 *             properties:
 *               firstname: { type: string }
 *               lastname: { type: string }
 *               username: { type: string }
 *               email: { type: string, format: email }
 *               phone: { type: string }
 *               password: { type: string, minLength: 8 }
 *               institutionId: { type: integer, description: "Registered institution (or send externalInstitutionName)" }
 *               externalInstitutionName: { type: string }
 *     responses:
 *       201: { description: Registered }
 *       400: { description: Validation failed }
 *       409: { description: Email or username already exists }
 */
router.post("/register", authLimiter, validate(registerValidator), controller.register);

/**
 * @swagger
 * /api/v1/auth/verify-email:
 *   post:
 *     tags: [Auth]
 *     summary: Verify email with the token from the email link
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [token]
 *             properties:
 *               token: { type: string }
 *     responses:
 *       200: { description: Email verified }
 *       400: { description: Invalid or expired link }
 */
router.post("/verify-email", authLimiter, validate(verifyEmailValidator), controller.verifyEmail);

/**
 * @swagger
 * /api/v1/auth/resend-verification:
 *   post:
 *     tags: [Auth]
 *     summary: Send the verification email again
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email: { type: string, format: email }
 *     responses:
 *       200: { description: Always returns the same message }
 */
router.post("/resend-verification", authLimiter, validate(resendVerificationValidator), controller.resendVerification);

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login with email or username. Returns an access token and sets the refresh-token cookie
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [identifier, password]
 *             properties:
 *               identifier: { type: string, description: "Email or username" }
 *               password: { type: string }
 *     responses:
 *       200: { description: Logged in }
 *       401: { description: Invalid credentials }
 *       403: { description: Email not verified or account deactivated }
 */
router.post("/login", authLimiter, validate(loginValidator), controller.login);

/**
 * @swagger
 * /api/v1/auth/refresh:
 *   post:
 *     tags: [Auth]
 *     summary: Get a new access token using the refresh-token cookie (the cookie is rotated)
 *     security: []
 *     responses:
 *       200: { description: New access token }
 *       401: { description: Refresh token missing, invalid or expired }
 */
router.post("/refresh", controller.refresh);

/**
 * @swagger
 * /api/v1/auth/logout:
 *   post:
 *     tags: [Auth]
 *     summary: Logout this device (revokes the refresh token)
 *     security: []
 *     responses:
 *       200: { description: Logged out }
 */
router.post("/logout", controller.logout);

/**
 * @swagger
 * /api/v1/auth/logout-all:
 *   post:
 *     tags: [Auth]
 *     summary: Logout from every device
 *     responses:
 *       200: { description: Logged out everywhere }
 */
router.post("/logout-all", authenticate, controller.logoutAll);

/**
 * @swagger
 * /api/v1/auth/forgot-password:
 *   post:
 *     tags: [Auth]
 *     summary: Email a password reset link
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email: { type: string, format: email }
 *     responses:
 *       200: { description: Always returns the same message }
 */
router.post("/forgot-password", authLimiter, validate(forgotPasswordValidator), controller.forgotPassword);

/**
 * @swagger
 * /api/v1/auth/reset-password:
 *   post:
 *     tags: [Auth]
 *     summary: Set a new password using the emailed token
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [token, password]
 *             properties:
 *               token: { type: string }
 *               password: { type: string, minLength: 8 }
 *     responses:
 *       200: { description: Password updated }
 *       400: { description: Invalid or expired link }
 */
router.post("/reset-password", authLimiter, validate(resetPasswordValidator), controller.resetPassword);

/**
 * @swagger
 * /api/v1/auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Current logged-in user
 *     responses:
 *       200: { description: User profile }
 *       401: { description: Not authenticated }
 */
router.get("/me", authenticate, controller.me);

module.exports = router;