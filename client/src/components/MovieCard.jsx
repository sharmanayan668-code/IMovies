import { Link } from "react-router-dom";
import { FaCalendarAlt, FaClock, FaHeart, FaRegHeart } from "react-icons/fa";
import { formatShowDate, resolvePosterUrl } from "../services/api";

const MovieCard = ({ movie, isFavorite = false, onToggleFavorite }) => {
  return (
    <div className="imovies-card movie-card">
      <div className="poster-wrap">
        <Link to={`/movie/${movie._id}`}>
          <img
            src={resolvePosterUrl(movie.posterImage)}
            alt={movie.movieName}
            loading="lazy"
          />
        </Link>
        <span className="cert-badge">{movie.certification || "UA"}</span>
        {onToggleFavorite && (
          <button
            type="button"
            className={`fav-btn ${isFavorite ? "active" : ""}`}
            onClick={() => onToggleFavorite(movie._id)}
            title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          >
            {isFavorite ? <FaHeart /> : <FaRegHeart />}
          </button>
        )}
      </div>

      <div className="p-3 d-flex flex-column flex-grow-1">
        <Link to={`/movie/${movie._id}`} className="text-white">
          <h5 className="fw-bold mb-2 text-truncate" title={movie.movieName}>
            {movie.movieName}
          </h5>
        </Link>

        <div className="d-flex flex-wrap gap-1 mb-3">
          {(movie.genres || []).slice(0, 3).map((genre) => (
            <span key={genre} className="genre-pill">
              {genre}
            </span>
          ))}
        </div>

        <div className="d-flex justify-content-between align-items-center text-muted-light small mb-3 mt-auto">
          <span>
            <FaCalendarAlt className="me-1 text-danger" />
            {formatShowDate(movie.releaseDate)}
          </span>
          <span>
            <FaClock className="me-1 text-danger" />
            {movie.runtime}
          </span>
        </div>

        <div className="d-flex gap-2">
          <Link
            to={`/movie/${movie._id}`}
            className="btn btn-imovies-outline btn-sm flex-grow-1"
          >
            Details
          </Link>
          <Link
            to={`/shows/${encodeURIComponent(movie.movieName)}`}
            state={{ movie }}
            className="btn btn-imovies btn-sm flex-grow-1"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
