const jwt = require("jsonwebtoken");

const getJwtSecret = () =>
  process.env.JWT_SECRET || "imovies_dev_jwt_secret_key_2026";

/**
 * Verifies JWT token from Authorization Bearer header or auth-token header.
 * Attaches decoded user payload to req.user.
 */
const fetchUser = (req, res, next) => {
  const authHeader = req.header("Authorization");
  const legacyHeader = req.header("auth-token");

  let token = null;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.slice(7).trim();
  } else if (legacyHeader) {
    token = legacyHeader.trim();
  }

  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "Authentication token missing" });
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret());
    req.user = decoded;
    return next();
  } catch (error) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};

/**
 * Ensures the authenticated user has admin role.
 */
const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res
      .status(403)
      .json({ success: false, message: "Admin access required" });
  }
  return next();
};

module.exports = { fetchUser, requireAdmin, getJwtSecret };
