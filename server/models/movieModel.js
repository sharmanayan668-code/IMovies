const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    movieName: {
      type: String,
      required: [true, "Movie name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    genres: {
      type: [String],
      default: [],
    },
    releaseDate: {
      type: String,
      required: [true, "Release date is required"],
    },
    runtime: {
      type: String,
      required: [true, "Runtime is required"],
    },
    certification: {
      type: String,
      default: "UA",
      trim: true,
    },
    trailerUrl: {
      type: String,
      default: "",
      trim: true,
    },
    posterImage: {
      type: String,
      required: [true, "Poster image is required"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movie", movieSchema);
