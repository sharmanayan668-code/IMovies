const mongoose = require("mongoose");

const showSchema = new mongoose.Schema(
  {
    showId: {
      type: String,
      unique: true,
      required: true,
      default: () => `SHW-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    },
    movieId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: [true, "Movie ID is required"],
    },
    movieName: {
      type: String,
      required: [true, "Movie name is required"],
      trim: true,
    },
    theatreId: {
      type: String,
      default: "",
    },
    theatreName: {
      type: String,
      required: [true, "Theatre name is required"],
      trim: true,
    },
    showDate: {
      type: String,
      required: [true, "Show date is required"],
    },
    showTime: {
      type: String,
      required: [true, "Show time is required"],
    },
    ticketsData: {
      bookedSeats: {
        type: [Number],
        default: [],
      },
      balconySeats: {
        type: Number,
        default: 60,
      },
      middleSeats: {
        type: Number,
        default: 100,
      },
      lowerSeats: {
        type: Number,
        default: 120,
      },
      balconySeatPrice: {
        type: Number,
        default: 260,
      },
      middleSeatPrice: {
        type: Number,
        default: 200,
      },
      lowerSeatPrice: {
        type: Number,
        default: 130,
      },
    },
    adminEmail: {
      type: String,
      required: [true, "Admin email is required"],
      lowercase: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Show", showSchema);
