const express = require("express");
const {
  addReview,
  getMovieReviews,
} = require("../controllers/reviewController");
const { fetchUser } = require("../middleware/fetchUser");

const router = express.Router();

router.post("/add", fetchUser, addReview);
router.get("/movie/:movieId", getMovieReviews);

module.exports = router;
