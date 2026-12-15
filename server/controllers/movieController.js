const Movie = require("../models/movieModel");
const Show = require("../models/showModel");
const Favorite = require("../models/favoriteModel");
const Review = require("../models/reviewModel");

const normalizeGenres = (genres) => {
  if (Array.isArray(genres)) {
    return genres.map((g) => String(g).trim()).filter(Boolean);
  }
  if (typeof genres === "string") {
    return genres
      .split(",")
      .map((g) => g.trim())
      .filter(Boolean);
  }
  return [];
};

const getMovies = async (req, res, next) => {
  try {
    const { search, genre } = req.query;
    const filter = {};

    if (search && search.trim()) {
      filter.movieName = { $regex: search.trim(), $options: "i" };
    }
    if (genre && genre.trim() && genre.toLowerCase() !== "all") {
      filter.genres = { $regex: `^${genre.trim()}$`, $options: "i" };
    }

    const movies = await Movie.find(filter).sort({ createdAt: -1 });
    return res.json({ success: true, movies });
  } catch (error) {
    return next(error);
  }
};

const getMovieById = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res
        .status(404)
        .json({ success: false, message: "Movie not found" });
    }
    return res.json({ success: true, movie });
  } catch (error) {
    return next(error);
  }
};

const addMovie = async (req, res, next) => {
  try {
    const {
      movieName,
      description,
      genres,
      releaseDate,
      runtime,
      certification,
      trailerUrl,
      posterImage,
    } = req.body;

    let resolvedPoster = posterImage ? posterImage.trim() : "";
    if (req.file) {
      resolvedPoster = `/uploads/${req.file.filename}`;
    }

    if (!movieName || !description || !releaseDate || !runtime || !resolvedPoster) {
      return res.status(400).json({
        success: false,
        message:
          "Movie name, description, release date, runtime, and poster image are required",
      });
    }

    const movie = await Movie.create({
      movieName: movieName.trim(),
      description: description.trim(),
      genres: normalizeGenres(genres),
      releaseDate,
      runtime: runtime.trim(),
      certification: (certification || "UA").trim(),
      trailerUrl: (trailerUrl || "").trim(),
      posterImage: resolvedPoster,
    });

    return res.status(201).json({
      success: true,
      message: "Movie added successfully",
      movie,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) {
      return res
        .status(404)
        .json({ success: false, message: "Movie not found" });
    }

    await Promise.all([
      Show.deleteMany({ movieId: movie._id }),
      Favorite.deleteMany({ movieId: movie._id }),
      Review.deleteMany({ movieId: movie._id }),
    ]);

    return res.json({
      success: true,
      message: "Movie deleted successfully",
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getMovies,
  getMovieById,
  addMovie,
  deleteMovie,
};
