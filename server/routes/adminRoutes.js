const express = require("express");
const {
  registerAdmin,
  loginAdmin,
  getDashboardStats,
} = require("../controllers/adminController");
const { fetchUser, requireAdmin } = require("../middleware/fetchUser");

const router = express.Router();

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.get("/stats", fetchUser, requireAdmin, getDashboardStats);

module.exports = router;
