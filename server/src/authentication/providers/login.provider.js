const { Op } = require("sequelize");
const { StatusCodes } = require("http-status-codes");
const User = require("../../models/user.model.js");
const ApiError = require("../../helpers/ApiError.js");
const { comparePassword } = require("../../helpers/password.helper.js");
const { signAccessToken } = require("../../helpers/token.helper.js");
const { toSafeUser } = require("../../helpers/user.helper.js");
const issueRefreshToken = require("./issueRefreshToken.provider.js");

async function loginProvider({ identifier, password }, meta) {
  const user = await User.findOne({
    where: { [Op.or]: [{ email: identifier.toLowerCase() }, { username: identifier.toLowerCase() }] },
  });

  // Same error + similar timing for "no such user" and "wrong password"
  const passwordOk = await comparePassword(password, user ? user.password : null);
  if (!user || !passwordOk) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Invalid credentials");
  }

  if (!user.isActive) {
    throw new ApiError(StatusCodes.FORBIDDEN, "Your account has been deactivated. Please contact support.");
  }

  if (!user.isEmailVerified) {
    throw new ApiError(StatusCodes.FORBIDDEN, "Please verify your email before logging in", {
      code: "EMAIL_NOT_VERIFIED",
    });
  }

  const refresh = await issueRefreshToken(user.id, meta);
  await user.update({ lastLoginAt: new Date() });

  return {
    accessToken: signAccessToken(user),
    refreshToken: refresh.token,
    refreshExpiresAt: refresh.expiresAt,
    user: toSafeUser(user),
  };
}

module.exports = loginProvider;