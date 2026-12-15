const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/userModel");
const Admin = require("./models/adminModel");
const Movie = require("./models/movieModel");
const Theatre = require("./models/theatreModel");
const Show = require("./models/showModel");

dotenv.config();

const sampleMovies = [
  {
    movieName: "RRR",
    description:
      "A fearless revolutionary and a dedicated British officer form an unlikely bond in 1920s India before discovering their true destinies.",
    genres: ["Action", "Drama", "Period"],
    releaseDate: "2022-03-25",
    runtime: "3h 07m",
    certification: "UA",
    trailerUrl: "https://www.youtube.com/watch?v=f_vbAtFSEc0",
    posterImage:
      "https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg",
  },
  {
    movieName: "Baahubali 2",
    description:
      "When Shiva learns his true heritage as Mahendra Baahubali, he uncovers the betrayal that destroyed his father's legacy in Mahishmati.",
    genres: ["Action", "Epic", "Drama"],
    releaseDate: "2017-04-28",
    runtime: "2h 47m",
    certification: "UA",
    trailerUrl: "https://www.youtube.com/watch?v=G62HrubdD6o",
    posterImage:
      "https://upload.wikimedia.org/wikipedia/en/9/93/Baahubali_2_The_Conclusion_poster.jpg",
  },
  {
    movieName: "OG",
    description:
      "A ruthless former underworld kingpin returns to Mumbai after years in exile to reclaim power and settle unfinished scores.",
    genres: ["Action", "Crime", "Thriller"],
    releaseDate: "2025-09-25",
    runtime: "2h 35m",
    certification: "A",
    trailerUrl: "https://www.youtube.com/watch?v=ePOglwefn7o",
    posterImage:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80",
  },
  {
    movieName: "Avatar",
    description:
      "On the lush alien world of Pandora, a paraplegic Marine is torn between following orders and protecting the world he feels is his home.",
    genres: ["Sci-Fi", "Adventure", "Action"],
    releaseDate: "2009-12-18",
    runtime: "2h 42m",
    certification: "UA",
    trailerUrl: "https://www.youtube.com/watch?v=5PSNL1qE6VY",
    posterImage:
      "https://upload.wikimedia.org/wikipedia/en/d/d6/Avatar_%282009_film%29_poster.jpg",
  },
  {
    movieName: "Toxic",
    description:
      "Set against a gritty coastal underworld, a brooding anti-hero navigates loyalty, power, and high-stakes cartel warfare.",
    genres: ["Action", "Thriller"],
    releaseDate: "2026-03-19",
    runtime: "2h 30m",
    certification: "A",
    trailerUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    posterImage:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80",
  },
];

const sampleTheatres = [
  {
    theatreName: "Srinivasa",
    location: "Hyderabad, Telangana",
    balconySeatPrice: 260,
    middleSeatPrice: 175,
    lowerSeatPrice: 130,
    balconySeats: 40,
    middleSeats: 60,
    lowerSeats: 60,
  },
  {
    theatreName: "Gokul",
    location: "Erragadda, Hyderabad",
    balconySeatPrice: 250,
    middleSeatPrice: 200,
    lowerSeatPrice: 140,
    balconySeats: 40,
    middleSeats: 60,
    lowerSeats: 60,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    const adminEmail = "admin@imovies.com";
    const userEmail = "user@imovies.com";

    const existingAdmin = await Admin.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const hashedAdminPassword = await bcrypt.hash("admin123", 10);
      await Admin.create({
        username: "IMovies Admin",
        email: adminEmail,
        password: hashedAdminPassword,
        role: "admin",
      });
    }

    const existingUser = await User.findOne({ email: userEmail });
    if (!existingUser) {
      const hashedUserPassword = await bcrypt.hash("user123", 10);
      await User.create({
        username: "Movie Buff",
        email: userEmail,
        password: hashedUserPassword,
        role: "user",
      });
    }

    const movieCount = await Movie.countDocuments();
    let movies = [];
    if (movieCount === 0) {
      movies = await Movie.insertMany(sampleMovies);
    } else {
      movies = await Movie.find();
    }

    const theatreCount = await Theatre.countDocuments();
    let theatres = [];
    if (theatreCount === 0) {
      theatres = await Theatre.insertMany(sampleTheatres);
    } else {
      theatres = await Theatre.find();
    }

    const showCount = await Show.countDocuments();
    if (showCount === 0 && movies.length > 0 && theatres.length > 0) {
      const today = new Date().toISOString().split("T")[0];
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

      const showsToCreate = [];
      for (const movie of movies.slice(0, 3)) {
        for (const theatre of theatres) {
          showsToCreate.push({
            movieId: movie._id,
            movieName: movie.movieName,
            theatreId: theatre.theatreId,
            theatreName: theatre.theatreName,
            showDate: today,
            showTime: "14:00",
            adminEmail,
            ticketsData: {
              bookedSeats: [12, 13],
              balconySeats: theatre.balconySeats,
              middleSeats: theatre.middleSeats,
              lowerSeats: theatre.lowerSeats,
              balconySeatPrice: theatre.balconySeatPrice,
              middleSeatPrice: theatre.middleSeatPrice,
              lowerSeatPrice: theatre.lowerSeatPrice,
            },
          });
          showsToCreate.push({
            movieId: movie._id,
            movieName: movie.movieName,
            theatreId: theatre.theatreId,
            theatreName: theatre.theatreName,
            showDate: tomorrow,
            showTime: "21:00",
            adminEmail,
            ticketsData: {
              bookedSeats: [],
              balconySeats: theatre.balconySeats,
              middleSeats: theatre.middleSeats,
              lowerSeats: theatre.lowerSeats,
              balconySeatPrice: theatre.balconySeatPrice,
              middleSeatPrice: theatre.middleSeatPrice,
              lowerSeatPrice: theatre.lowerSeatPrice,
            },
          });
        }
      }
      await Show.insertMany(showsToCreate);
    }

    console.log("Seed completed successfully!");
    console.log("Demo Admin -> admin@imovies.com / admin123");
    console.log("Demo User  -> user@imovies.com / user123");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seedDatabase();
