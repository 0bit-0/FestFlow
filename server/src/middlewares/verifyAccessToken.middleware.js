const { StatusCodes } = require("http-status-codes");
const jwt = require("jsonwebtoken");

const verifyAccessToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  // Extract Bearer <token>
  const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>

  if (token == null)
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ message: "You are not Authorized to perform this request" }); // No token present

  jwt.verify(token, process.env.JWT_ACCESS_SECRET, (err, user) => {
    if (err)
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({ message: "Your token is either expired or invalid.", error: err.message });

    req.user = user;
    console.log("Access Token Decode:", jwt.decode(token));
    next();
  });
};

module.exports = verifyAccessToken;