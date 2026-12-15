const express = require("express");
const {
  getAllShows,
  getMovieShows,
  getShowById,
  addShow,
  deleteShow,
} = require("../controllers/showController");
const { fetchUser, requireAdmin } = require("../middleware/fetchUser");

const router = express.Router();

router.get("/getshows", getAllShows);
router.get("/getmovieshows/:movieName", getMovieShows);
router.get("/show/:id", getShowById);
router.post("/addshow", fetchUser, requireAdmin, addShow);
router.delete("/delete/:id", fetchUser, requireAdmin, deleteShow);

module.exports = router;
