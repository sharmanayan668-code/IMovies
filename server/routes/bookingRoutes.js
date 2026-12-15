const express = require("express");
const {
  createBooking,
  getUserBookings,
  getAllBookings,
} = require("../controllers/bookingController");
const { fetchUser, requireAdmin } = require("../middleware/fetchUser");

const router = express.Router();

router.post("/create", fetchUser, createBooking);
router.get("/user", fetchUser, getUserBookings);
router.get("/all", fetchUser, requireAdmin, getAllBookings);

module.exports = router;
