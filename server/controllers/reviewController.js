const Review = require("../models/reviewModel");
const Movie = require("../models/movieModel");

const addReview = async (req, res, next) => {
  try {
    const { movieId, rating, comment } = req.body;
    if (!movieId || !rating || !comment || !comment.trim()) {
      return res.status(400).json({
        success: false,
        message: "Movie, rating (1-5), and comment are required",
      });
    }

    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res
        .status(404)
        .json({ success: false, message: "Movie not found" });
    }

    const numericRating = Number(rating);
    if (numericRating < 1 || numericRating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    const review = await Review.create({
      userEmail: req.user.email,
      username: req.user.username || req.user.email.split("@")[0],
      movieId,
      rating: numericRating,
      comment: comment.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Review posted successfully",
      review,
    });
  } catch (error) {
    return next(error);
  }
};

const getMovieReviews = async (req, res, next) => {
  try {
    const { movieId } = req.params;
    const reviews = await Review.find({ movieId }).sort({ createdAt: -1 });

    const averageRating =
      reviews.length > 0
        ? Number(
            (
              reviews.reduce((sum, item) => sum + item.rating, 0) /
              reviews.length
            ).toFixed(1)
          )
        : 0;

    return res.json({
      success: true,
      reviews,
      averageRating,
      totalReviews: reviews.length,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  addReview,
  getMovieReviews,
};
