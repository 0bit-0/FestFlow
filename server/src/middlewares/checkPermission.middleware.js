const { StatusCodes } = require("http-status-codes");
const User = require("../models/jb_users.model");
const checkPermission = require("../helpers/checkPermission.helper");

function requirePermission(permissionName) {
  return async (req, res, next) => {
    try {
      const userId = req.user.sub;

      const user = await User.findOne({
        where: { id: userId, status: 1 },
        attributes: ["id", "role_id"],
      });

      if (!user) {
        return res.status(StatusCodes.UNAUTHORIZED).json({
          message: "User not found or account is inactive",
        });
      }

      const hasPermission = await checkPermission(user.role_id, permissionName);

      if (!hasPermission) {
        return res.status(StatusCodes.FORBIDDEN).json({
          message: `Access denied. Required permission: ${permissionName}`,
        });
      }

      next();
    } catch (error) {
      return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        reason: "Unable to process your request at the moment, please try later.",
      });
    }
  };
}

module.exports = requirePermission;