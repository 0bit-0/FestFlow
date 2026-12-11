const { StatusCodes } = require("http-status-codes");
const ApiError = require("../helpers/ApiError.js");
const asyncHandler = require("../helpers/asyncHandler.js");
const { verifyAccessToken } = require("../helpers/token.helper.js");
const User = require("../models/user.model.js");

// Requires a valid access token. Sets req.user.
const authenticate = asyncHandler(async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  if (scheme !== "Bearer" || !token) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Authentication required");
  }

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch (err) {
    const expired = err.name === "TokenExpiredError";
    throw new ApiError(
      StatusCodes.UNAUTHORIZED,
      expired ? "Access token expired" : "Invalid access token",
      { code: expired ? "TOKEN_EXPIRED" : "TOKEN_INVALID" }
    );
  }

  // Loading the user means a deactivated account is locked out immediately
  const user = await User.findByPk(payload.sub);
  if (!user || !user.isActive) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Account not found or deactivated");
  }

  req.user = user;
  next();
});

// Usage: router.post("/fests", authenticate, authorize("InstitutionAdmin"), ...)
const authorize = (...allowedTypes) => (req, res, next) => {
  if (!req.user) {
    return next(new ApiError(StatusCodes.UNAUTHORIZED, "Authentication required"));
  }
  if (!allowedTypes.includes(req.user.userType)) {
    return next(new ApiError(StatusCodes.FORBIDDEN, "You do not have permission to perform this action"));
  }
  next();
};

module.exports = { authenticate, authorize };