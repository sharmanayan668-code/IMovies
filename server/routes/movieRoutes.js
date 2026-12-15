const express = require("express");
const {
  getMovies,
  getMovieById,
  addMovie,
  deleteMovie,
} = require("../controllers/movieController");
const { fetchUser, requireAdmin } = require("../middleware/fetchUser");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.get("/getmovies", getMovies);
router.post(
  "/addmovie",
  fetchUser,
  requireAdmin,
  upload.single("poster"),
  addMovie
);
router.delete("/delete/:id", fetchUser, requireAdmin, deleteMovie);
router.delete("/deletemovie/:id", fetchUser, requireAdmin, deleteMovie);
router.get("/:id", getMovieById);

module.exports = router;
