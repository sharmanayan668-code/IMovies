const express = require("express");
const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
} = require("../controllers/authController");
const { fetchUser } = require("../middleware/fetchUser");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", fetchUser, getUserProfile);
router.put("/profile", fetchUser, updateUserProfile);

module.exports = router;
