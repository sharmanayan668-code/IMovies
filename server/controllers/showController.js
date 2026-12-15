const mongoose = require("mongoose");
const Show = require("../models/showModel");
const Movie = require("../models/movieModel");
const Theatre = require("../models/theatreModel");

const getAllShows = async (req, res, next) => {
  try {
    const shows = await Show.find()
      .populate("movieId", "movieName posterImage certification runtime genres")
      .sort({ showDate: 1, showTime: 1 });
    return res.json({ success: true, shows });
  } catch (error) {
    return next(error);
  }
};

const getMovieShows = async (req, res, next) => {
  try {
    const param = decodeURIComponent(req.params.movieName || "").trim();
    if (!param) {
      return res
        .status(400)
        .json({ success: false, message: "Movie identifier is required" });
    }

    const query = mongoose.Types.ObjectId.isValid(param)
      ? { movieId: param }
      : { movieName: { $regex: `^${param.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" } };

    const shows = await Show.find(query)
      .populate("movieId", "movieName posterImage certification runtime genres")
      .sort({ showDate: 1, showTime: 1 });

    return res.json({ success: true, shows });
  } catch (error) {
    return next(error);
  }
};

const getShowById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { $or: [{ _id: id }, { showId: id }] }
      : { showId: id };

    const show = await Show.findOne(query).populate(
      "movieId",
      "movieName posterImage certification runtime genres"
    );

    if (!show) {
      return res
        .status(404)
        .json({ success: false, message: "Show not found" });
    }

    return res.json({ success: true, show });
  } catch (error) {
    return next(error);
  }
};

const addShow = async (req, res, next) => {
  try {
    const { movieId, theatreId, theatreName, showDate, showTime } = req.body;

    if (!movieId || (!theatreId && !theatreName) || !showDate || !showTime) {
      return res.status(400).json({
        success: false,
        message: "Movie, theatre, show date, and show time are required",
      });
    }

    const movie = mongoose.Types.ObjectId.isValid(movieId)
      ? await Movie.findById(movieId)
      : await Movie.findOne({ movieName: movieId });

    if (!movie) {
      return res
        .status(404)
        .json({ success: false, message: "Selected movie not found" });
    }

    const theatreQuery = theatreId
      ? mongoose.Types.ObjectId.isValid(theatreId)
        ? { $or: [{ _id: theatreId }, { theatreId }] }
        : { theatreId }
      : { theatreName };

    const theatre = await Theatre.findOne(theatreQuery);
    if (!theatre) {
      return res
        .status(404)
        .json({ success: false, message: "Selected theatre not found" });
    }

    const show = await Show.create({
      movieId: movie._id,
      movieName: movie.movieName,
      theatreId: theatre.theatreId,
      theatreName: theatre.theatreName,
      showDate,
      showTime,
      adminEmail: req.user.email,
      ticketsData: {
        bookedSeats: [],
        balconySeats: theatre.balconySeats,
        middleSeats: theatre.middleSeats,
        lowerSeats: theatre.lowerSeats,
        balconySeatPrice: theatre.balconySeatPrice,
        middleSeatPrice: theatre.middleSeatPrice,
        lowerSeatPrice: theatre.lowerSeatPrice,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Show scheduled successfully",
      show,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteShow = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { $or: [{ _id: id }, { showId: id }] }
      : { showId: id };

    const show = await Show.findOneAndDelete(query);
    if (!show) {
      return res
        .status(404)
        .json({ success: false, message: "Show not found" });
    }

    return res.json({
      success: true,
      message: "Show deleted successfully",
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getAllShows,
  getMovieShows,
  getShowById,
  addShow,
  deleteShow,
};
