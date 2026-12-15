const mongoose = require("mongoose");
const Booking = require("../models/bookingModel");
const Show = require("../models/showModel");
const Movie = require("../models/movieModel");

const resolveSeatInfo = (seatNumber, ticketsData) => {
  const balconyCount = ticketsData.balconySeats || 0;
  const middleCount = ticketsData.middleSeats || 0;
  const lowerCount = ticketsData.lowerSeats || 0;
  const totalSeats = balconyCount + middleCount + lowerCount;

  if (seatNumber < 1 || seatNumber > totalSeats) {
    return null;
  }

  if (seatNumber <= balconyCount) {
    return {
      seatNumber,
      tier: "Balcony",
      price: ticketsData.balconySeatPrice,
    };
  }
  if (seatNumber <= balconyCount + middleCount) {
    return {
      seatNumber,
      tier: "Middle",
      price: ticketsData.middleSeatPrice,
    };
  }
  return {
    seatNumber,
    tier: "Lower",
    price: ticketsData.lowerSeatPrice,
  };
};

const createBooking = async (req, res, next) => {
  try {
    const { showId, seats, ticketsData } = req.body;
    const rawSeats = Array.isArray(seats)
      ? seats
      : Array.isArray(ticketsData?.seats)
      ? ticketsData.seats
      : [];

    const seatNumbers = [
      ...new Set(rawSeats.map((n) => Number(n)).filter((n) => Number.isInteger(n) && n > 0)),
    ].sort((a, b) => a - b);

    if (!showId || seatNumbers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Show ID and at least one seat must be selected",
      });
    }

    const showQuery = mongoose.Types.ObjectId.isValid(showId)
      ? { $or: [{ _id: showId }, { showId }] }
      : { showId };

    const show = await Show.findOne(showQuery);
    if (!show) {
      return res
        .status(404)
        .json({ success: false, message: "Show not found" });
    }

    const seatDetails = [];
    let totalPrice = 0;

    for (const seatNum of seatNumbers) {
      const info = resolveSeatInfo(seatNum, show.ticketsData);
      if (!info) {
        return res.status(400).json({
          success: false,
          message: `Seat ${seatNum} is outside this theatre's layout`,
        });
      }
      seatDetails.push(info);
      totalPrice += info.price;
    }

    const updatedShow = await Show.findOneAndUpdate(
      {
        _id: show._id,
        "ticketsData.bookedSeats": { $nin: seatNumbers },
      },
      {
        $push: { "ticketsData.bookedSeats": { $each: seatNumbers } },
      },
      { new: true }
    );

    if (!updatedShow) {
      return res.status(409).json({
        success: false,
        message: "One or more selected seats have already been booked",
      });
    }

    const movie = await Movie.findById(show.movieId);

    const booking = await Booking.create({
      userEmail: req.user.email,
      showId: show.showId,
      movieId: show.movieId,
      movieName: show.movieName,
      posterImage: movie?.posterImage || "",
      theatreName: show.theatreName,
      showDate: show.showDate,
      showTime: show.showTime,
      ticketsData: {
        seats: seatNumbers,
        seatDetails,
      },
      totalPrice,
      bookingDate: new Date(),
    });

    return res.status(201).json({
      success: true,
      message: "Tickets booked successfully",
      booking,
    });
  } catch (error) {
    return next(error);
  }
};

const getUserBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ userEmail: req.user.email }).sort({
      bookingDate: -1,
    });
    return res.json({ success: true, bookings });
  } catch (error) {
    return next(error);
  }
};

const getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find().sort({ bookingDate: -1 });
    return res.json({ success: true, bookings });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createBooking,
  getUserBookings,
  getAllBookings,
};
