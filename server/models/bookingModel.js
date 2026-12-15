const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      unique: true,
      required: true,
      default: () => `BKG-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    },
    userEmail: {
      type: String,
      required: [true, "User email is required"],
      lowercase: true,
      trim: true,
    },
    showId: {
      type: String,
      required: [true, "Show ID is required"],
    },
    movieId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
    },
    movieName: {
      type: String,
      required: true,
    },
    posterImage: {
      type: String,
      default: "",
    },
    theatreName: {
      type: String,
      required: true,
    },
    showDate: {
      type: String,
      required: true,
    },
    showTime: {
      type: String,
      required: true,
    },
    ticketsData: {
      seats: {
        type: [Number],
        required: true,
      },
      seatDetails: [
        {
          seatNumber: Number,
          tier: String,
          price: Number,
        },
      ],
    },
    totalPrice: {
      type: Number,
      required: [true, "Total price is required"],
      min: 0,
    },
    bookingDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
