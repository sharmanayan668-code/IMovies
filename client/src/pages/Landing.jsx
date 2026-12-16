import { Link } from "react-router-dom";
import { FaFilm, FaPlayCircle, FaTicketAlt, FaUserShield } from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";

const Landing = () => {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <section className="landing-hero">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <span className="genre-pill d-inline-flex align-items-center gap-2 mb-3">
              <FaFilm /> Welcome to IMovies Cinema Studio
            </span>
            <h1 className="display-4 fw-bold mb-3">
              Book Your Next Big Screen{" "}
              <span className="hero-highlight">Experience</span> in Seconds
            </h1>
            <p className="lead text-muted-light mb-4">
              Discover trending blockbusters, pick your favourite theatre and
              showtime, choose Balcony, Middle, or Lower seats interactively, and
              manage all your bookings in one sleek studio.
            </p>

            <div className="d-flex flex-wrap gap-3">
              {isAuthenticated ? (
                <Link
                  to={isAdmin ? "/admin" : "/home"}
                  className="btn btn-imovies btn-lg px-4"
                >
                  {isAdmin ? "Go to Admin Dashboard" : "Explore Movies"}
                </Link>
              ) : (
                <>
                  <Link to="/login" className="btn btn-imovies btn-lg px-4">
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="btn btn-imovies-outline btn-lg px-4"
                  >
                    Sign Up
                  </Link>
                  <Link
                    to="/home"
                    className="btn btn-link text-white text-decoration-none d-inline-flex align-items-center gap-2"
                  >
                    <FaPlayCircle className="text-danger" /> Browse Movies
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="col-lg-5">
            <div className="imovies-card p-4">
              <h5 className="fw-bold mb-4">Why Movie Lovers Choose IMovies</h5>
              <div className="d-flex flex-column gap-3">
                <div className="p-3 rounded-3 bg-dark bg-opacity-25 border border-secondary border-opacity-25">
                  <div className="fw-semibold mb-1 d-flex align-items-center gap-2">
                    <FaTicketAlt className="text-danger" /> Real-Time Seat Map
                  </div>
                  <small className="text-muted-light">
                    Choose exact seat numbers across Balcony, Middle, and Lower
                    tiers with instant pricing.
                  </small>
                </div>

                <div className="p-3 rounded-3 bg-dark bg-opacity-25 border border-secondary border-opacity-25">
                  <div className="fw-semibold mb-1 d-flex align-items-center gap-2">
                    <FaFilm className="text-danger" /> Trailers, Reviews & Favorites
                  </div>
                  <small className="text-muted-light">
                    Watch movie trailers, read audience ratings, and save top
                    picks to your watchlist.
                  </small>
                </div>

                <div className="p-3 rounded-3 bg-dark bg-opacity-25 border border-secondary border-opacity-25">
                  <div className="fw-semibold mb-1 d-flex align-items-center gap-2">
                    <FaUserShield className="text-danger" /> Complete Admin Console
                  </div>
                  <small className="text-muted-light">
                    Manage movies, theatres, dynamic showtimes, and monitor live
                    customer bookings effortlessly.
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Landing;
