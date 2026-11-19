const { StatusCodes } = require("http-status-codes");
const User = require("../models/jb_users.model");

const ADMIN_ROLE_ID = 1;

async function verifyAdmin(req, res, next) {
  try {
    const userId = req.user.sub;

    const user = await User.findOne({
      where: { id: userId, role_id: ADMIN_ROLE_ID, status: 1 },
      attributes: ["id", "role_id", "status"],
    });

    if (!user) {
      return res.status(StatusCodes.FORBIDDEN).json({
        message: "Access denied. Admin privileges required.",
      });
    }

    next();
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      reason: "Unable to process your request at the moment, please try later.",
    });
  }
}

module.exports = verifyAdmin;