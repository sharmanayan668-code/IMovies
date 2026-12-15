const Theatre = require("../models/theatreModel");

const getTheatres = async (req, res, next) => {
  try {
    const theatres = await Theatre.find().sort({ createdAt: -1 });
    return res.json({ success: true, theatres });
  } catch (error) {
    return next(error);
  }
};

const addTheatre = async (req, res, next) => {
  try {
    const {
      theatreName,
      location,
      balconySeatPrice,
      middleSeatPrice,
      lowerSeatPrice,
      balconySeats,
      middleSeats,
      lowerSeats,
    } = req.body;

    if (
      !theatreName ||
      !location ||
      balconySeatPrice === undefined ||
      middleSeatPrice === undefined ||
      lowerSeatPrice === undefined ||
      balconySeats === undefined ||
      middleSeats === undefined ||
      lowerSeats === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "All theatre details, seat prices, and seat counts are required",
      });
    }

    const theatre = await Theatre.create({
      theatreName: theatreName.trim(),
      location: location.trim(),
      balconySeatPrice: Number(balconySeatPrice),
      middleSeatPrice: Number(middleSeatPrice),
      lowerSeatPrice: Number(lowerSeatPrice),
      balconySeats: Number(balconySeats),
      middleSeats: Number(middleSeats),
      lowerSeats: Number(lowerSeats),
    });

    return res.status(201).json({
      success: true,
      message: "Theatre added successfully",
      theatre,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteTheatre = async (req, res, next) => {
  try {
    const theatre = await Theatre.findByIdAndDelete(req.params.id);
    if (!theatre) {
      return res
        .status(404)
        .json({ success: false, message: "Theatre not found" });
    }
    return res.json({
      success: true,
      message: "Theatre deleted successfully",
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getTheatres,
  addTheatre,
  deleteTheatre,
};
