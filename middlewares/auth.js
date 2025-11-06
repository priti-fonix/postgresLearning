const jwt = require("jsonwebtoken");
require("dotenv").config();
const { sendresponse } = require("../utils/response");

// Middleware to verify JWT token
const isAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return sendresponse(res, 401, false, "authorization token missing");
    }

    const token = authHeader.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to request object
    req.user = decoded;
    next();
  } catch (error) {
    console.error("Auth middleware error:", error.message);
    return sendresponse(
      res,
      500,
      false,
      "Internal server error",
      error.message
    );
  }
};

module.exports = { isAuth };
