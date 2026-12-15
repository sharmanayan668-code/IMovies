const express = require("express");
const {
  addFavorite,
  removeFavorite,
  getFavorites,
} = require("../controllers/favoriteController");
const { fetchUser } = require("../middleware/fetchUser");

const router = express.Router();

router.post("/add", fetchUser, addFavorite);
router.delete("/remove", fetchUser, removeFavorite);
router.delete("/remove/:movieId", fetchUser, removeFavorite);
router.get("/get", fetchUser, getFavorites);

module.exports = router;
