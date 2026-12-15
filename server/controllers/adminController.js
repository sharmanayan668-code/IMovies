const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/adminModel");
const Movie = require("../models/movieModel");
const Theatre = require("../models/theatreModel");
const Show = require("../models/showModel");
const Booking = require("../models/bookingModel");
const { getJwtSecret } = require("../middleware/fetchUser");

const signAdminToken = (admin) =>
  jwt.sign(
    {
      id: admin._id,
      username: admin.username,
      email: admin.email,
      role: "admin",
    },
    getJwtSecret(),
    { expiresIn: "7d" }
  );

const registerAdmin = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Username, email, and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await Admin.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "An admin account with this email already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const admin = await Admin.create({
      username: username.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: "admin",
    });

    const token = signAdminToken(admin);

    return res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      token,
      user: {
        id: admin._id,
        username: admin.username,
        email: admin.email,
        role: "admin",
      },
    });
  } catch (error) {
    return next(error);
  }
};

const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const admin = await Admin.findOne({ email: normalizedEmail });
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials",
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials",
      });
    }

    const token = signAdminToken(admin);

    return res.json({
      success: true,
      message: "Admin login successful",
      token,
      user: {
        id: admin._id,
        username: admin.username,
        email: admin.email,
        role: "admin",
      },
    });
  } catch (error) {
    return next(error);
  }
};

const getDashboardStats = async (req, res, next) => {
  try {
    const [totalMovies, totalTheatres, totalShows, totalBookings, bookings] =
      await Promise.all([
        Movie.countDocuments(),
        Theatre.countDocuments(),
        Show.countDocuments(),
        Booking.countDocuments(),
        Booking.find({}, "totalPrice"),
      ]);

    const totalRevenue = bookings.reduce(
      (sum, item) => sum + (item.totalPrice || 0),
      0
    );

    return res.json({
      success: true,
      stats: {
        totalMovies,
        totalTheatres,
        totalShows,
        totalBookings,
        totalRevenue,
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  registerAdmin,
  loginAdmin,
  getDashboardStats,
};
