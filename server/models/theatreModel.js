const mongoose = require("mongoose");

const theatreSchema = new mongoose.Schema(
  {
    theatreName: {
      type: String,
      required: [true, "Theatre name is required"],
      trim: true,
    },
    theatreId: {
      type: String,
      unique: true,
      required: true,
      default: () => `THT-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    },
    location: {
      type: String,
      required: [true, "Theatre location is required"],
      trim: true,
    },
    balconySeatPrice: {
      type: Number,
      required: [true, "Balcony seat price is required"],
      min: 0,
    },
    middleSeatPrice: {
      type: Number,
      required: [true, "Middle seat price is required"],
      min: 0,
    },
    lowerSeatPrice: {
      type: Number,
      required: [true, "Lower seat price is required"],
      min: 0,
    },
    balconySeats: {
      type: Number,
      required: [true, "Balcony seat count is required"],
      min: 0,
    },
    middleSeats: {
      type: Number,
      required: [true, "Middle seat count is required"],
      min: 0,
    },
    lowerSeats: {
      type: Number,
      required: [true, "Lower seat count is required"],
      min: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Theatre", theatreSchema);
