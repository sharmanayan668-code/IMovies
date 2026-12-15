const express = require("express");
const {
  getTheatres,
  addTheatre,
  deleteTheatre,
} = require("../controllers/theatreController");
const { fetchUser, requireAdmin } = require("../middleware/fetchUser");

const router = express.Router();

router.get("/gettheatres", getTheatres);
router.post("/addtheatre", fetchUser, requireAdmin, addTheatre);
router.delete("/delete/:id", fetchUser, requireAdmin, deleteTheatre);

module.exports = router;
