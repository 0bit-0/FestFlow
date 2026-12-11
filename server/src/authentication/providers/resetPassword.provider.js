const { Op } = require("sequelize");
const { StatusCodes } = require("http-status-codes");
const User = require("../../models/user.model.js");
const ApiError = require("../../helpers/ApiError.js");
const { hashToken } = require("../../helpers/token.helper.js");
const { hashPassword } = require("../../helpers/password.helper.js");
const { logoutAllProvider } = require("./logout.provider.js");

async function resetPasswordProvider({ token, password }) {
  const user = await User.findOne({
    where: {
      resetToken: hashToken(token),
      resetTokenExpiry: { [Op.gt]: new Date() },
    },
  });

  if (!user) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Reset link is invalid or has expired", {
      code: "RESET_INVALID",
    });
  }

  await user.update({
    password: await hashPassword(password),
    resetToken: null,
    resetTokenExpiry: null,
  });

  // Password changed: sign the user out everywhere
  await logoutAllProvider(user.id);
}

module.exports = resetPasswordProvider;