const Favorite = require("../models/favoriteModel");
const Movie = require("../models/movieModel");

const addFavorite = async (req, res, next) => {
  try {
    const { movieId } = req.body;
    if (!movieId) {
      return res
        .status(400)
        .json({ success: false, message: "movieId is required" });
    }

    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res
        .status(404)
        .json({ success: false, message: "Movie not found" });
    }

    const existing = await Favorite.findOne({
      userEmail: req.user.email,
      movieId,
    });

    if (existing) {
      return res.json({
        success: true,
        message: "Movie is already in favorites",
        favorite: existing,
      });
    }

    const favorite = await Favorite.create({
      userEmail: req.user.email,
      movieId,
    });

    return res.status(201).json({
      success: true,
      message: "Added to favorites",
      favorite,
    });
  } catch (error) {
    return next(error);
  }
};

const removeFavorite = async (req, res, next) => {
  try {
    const movieId = req.params.movieId || req.body?.movieId || req.query?.movieId;
    if (!movieId) {
      return res
        .status(400)
        .json({ success: false, message: "movieId is required" });
    }

    const deleted = await Favorite.findOneAndDelete({
      userEmail: req.user.email,
      movieId,
    });

    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Favorite entry not found" });
    }

    return res.json({
      success: true,
      message: "Removed from favorites",
    });
  } catch (error) {
    return next(error);
  }
};

const getFavorites = async (req, res, next) => {
  try {
    const favorites = await Favorite.find({ userEmail: req.user.email })
      .populate("movieId")
      .sort({ createdAt: -1 });

    const validFavorites = favorites.filter((fav) => fav.movieId);
    return res.json({ success: true, favorites: validFavorites });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  addFavorite,
  removeFavorite,
  getFavorites,
};
