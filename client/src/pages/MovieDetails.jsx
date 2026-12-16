import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaCalendarAlt,
  FaClock,
  FaHeart,
  FaPlay,
  FaRegHeart,
  FaStar,
  FaTicketAlt,
} from "react-icons/fa";
import { toast } from "react-toastify";
import api, {
  extractApiError,
  formatShowDate,
  resolvePosterUrl,
} from "../services/api";
import { useAuth } from "../hooks/useAuth";
import Loader from "../components/Loader";

const getYouTubeEmbedUrl = (url) => {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`;
    }
    const v = parsed.searchParams.get("v");
    if (v) return `https://www.youtube.com/embed/${v}`;
  } catch {
    return "";
  }
  return "";
};

const MovieDetails = () => {
  const { id } = useParams();
  const { isAuthenticated, isAdmin } = useAuth();

  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadMovieDetails = async () => {
    setLoading(true);
    try {
      const [movieRes, reviewRes] = await Promise.all([
        api.get(`/api/movie/${id}`),
        api.get(`/api/review/movie/${id}`),
      ]);
      setMovie(movieRes.data.movie);
      setReviews(reviewRes.data.reviews || []);
      setAverageRating(reviewRes.data.averageRating || 0);

      if (isAuthenticated && !isAdmin) {
        try {
          const favRes = await api.get("/api/favorite/get");
          const exists = (favRes.data.favorites || []).some(
            (fav) => fav.movieId?._id === id
          );
          setIsFavorite(exists);
        } catch {
          // ignore
        }
      }
    } catch (error) {
      toast.error(extractApiError(error, "Failed to load movie details"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovieDetails();
  }, [id, isAuthenticated]);

  const handleToggleFavorite = async () => {
    if (!isAuthenticated) {
      toast.info("Please sign in to manage favorites");
      return;
    }

    try {
      if (isFavorite) {
        await api.delete(`/api/favorite/remove/${id}`);
        setIsFavorite(false);
        toast.info("Removed from favorites");
      } else {
        await api.post("/api/favorite/add", { movieId: id });
        setIsFavorite(true);
        toast.success("Added to favorites");
      }
    } catch (error) {
      toast.error(extractApiError(error, "Failed to update favorite"));
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSubmittingReview(true);
    try {
      await api.post("/api/review/add", {
        movieId: id,
        rating: Number(rating),
        comment,
      });
      toast.success("Review submitted!");
      setComment("");
      setRating(5);
      const reviewRes = await api.get(`/api/review/movie/${id}`);
      setReviews(reviewRes.data.reviews || []);
      setAverageRating(reviewRes.data.averageRating || 0);
    } catch (error) {
      toast.error(extractApiError(error, "Could not post review"));
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <Loader message="Loading movie details..." />;
  if (!movie) {
    return (
      <div className="container py-5 text-center">
        <h4>Movie not found</h4>
        <Link to="/home" className="btn btn-imovies mt-3">
          Back to Movies
        </Link>
      </div>
    );
  }

  const embedUrl = getYouTubeEmbedUrl(movie.trailerUrl);

  return (
    <div className="container py-4">
      <div className="imovies-card p-4 p-md-5 mb-4">
        <div className="row g-4 align-items-start">
          <div className="col-md-4 col-lg-3">
            <img
              src={resolvePosterUrl(movie.posterImage)}
              alt={movie.movieName}
              className="w-100 rounded-3 shadow"
              style={{ aspectRatio: "2 / 3", objectFit: "cover" }}
            />
          </div>

          <div className="col-md-8 col-lg-9">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
              <h1 className="fw-bold mb-0">{movie.movieName}</h1>
              {!isAdmin && (
                <button
                  type="button"
                  className="btn btn-imovies-outline btn-sm d-inline-flex align-items-center gap-2"
                  onClick={handleToggleFavorite}
                >
                  {isFavorite ? <FaHeart className="text-danger" /> : <FaRegHeart />}
                  {isFavorite ? "Favorited" : "Add to Favorites"}
                </button>
              )}
            </div>

            <div className="d-flex flex-wrap gap-2 mb-3">
              <span className="badge bg-light text-dark fw-bold">
                {movie.certification || "UA"}
              </span>
              {(movie.genres || []).map((g) => (
                <span key={g} className="genre-pill">
                  {g}
                </span>
              ))}
              {averageRating > 0 && (
                <span className="badge bg-warning text-dark d-inline-flex align-items-center gap-1">
                  <FaStar /> {averageRating} / 5 ({reviews.length})
                </span>
              )}
            </div>

            <p className="text-muted-light mb-4">{movie.description}</p>

            <div className="d-flex flex-wrap gap-4 text-muted-light small mb-4">
              <span>
                <FaCalendarAlt className="text-danger me-2" />
                Release: <strong className="text-white">{formatShowDate(movie.releaseDate)}</strong>
              </span>
              <span>
                <FaClock className="text-danger me-2" />
                Runtime: <strong className="text-white">{movie.runtime}</strong>
              </span>
            </div>

            <div className="d-flex flex-wrap gap-3">
              <Link
                to={`/shows/${encodeURIComponent(movie.movieName)}`}
                state={{ movie }}
                className="btn btn-imovies px-4 d-inline-flex align-items-center gap-2"
              >
                <FaTicketAlt /> Book Tickets
              </Link>
              {movie.trailerUrl && (
                <a
                  href={movie.trailerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-imovies-outline px-4 d-inline-flex align-items-center gap-2"
                >
                  <FaPlay /> Watch Trailer
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {embedUrl && (
        <div className="imovies-card p-4 mb-4">
          <h5 className="fw-bold mb-3">Official Trailer</h5>
          <div className="ratio ratio-16x9 rounded-3 overflow-hidden">
            <iframe
              src={embedUrl}
              title={`${movie.movieName} Trailer`}
              allowFullScreen
            />
          </div>
        </div>
      )}

      <div className="imovies-card p-4">
        <h5 className="fw-bold mb-4">Audience Reviews ({reviews.length})</h5>

        {isAuthenticated && !isAdmin && (
          <form onSubmit={handleReviewSubmit} className="mb-4 pb-4 border-bottom border-secondary border-opacity-25">
            <div className="row g-3 align-items-end">
              <div className="col-md-3">
                <label className="form-label small fw-semibold">Rating</label>
                <select
                  className="form-select imovies-input"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                >
                  <option value={5}>5 Stars - Masterpiece</option>
                  <option value={4}>4 Stars - Great</option>
                  <option value={3}>3 Stars - Good</option>
                  <option value={2}>2 Stars - Fair</option>
                  <option value={1}>1 Star - Poor</option>
                </select>
              </div>
              <div className="col-md-7">
                <label className="form-label small fw-semibold">Your Review</label>
                <input
                  type="text"
                  className="form-control imovies-input"
                  placeholder="Share what you liked about the movie..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-2">
                <button
                  type="submit"
                  className="btn btn-imovies w-100"
                  disabled={submittingReview}
                >
                  {submittingReview ? "Posting..." : "Post"}
                </button>
              </div>
            </div>
          </form>
        )}

        {reviews.length === 0 ? (
          <p className="text-muted-light mb-0">
            No reviews yet. Be the first to review {movie.movieName}!
          </p>
        ) : (
          <div className="d-flex flex-column gap-3">
            {reviews.map((rev) => (
              <div
                key={rev._id}
                className="p-3 rounded-3 bg-dark bg-opacity-25 border border-secondary border-opacity-25"
              >
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <strong className="text-white">{rev.username || rev.userEmail}</strong>
                  <span className="badge bg-warning text-dark">
                    <FaStar className="me-1" /> {rev.rating}
                  </span>
                </div>
                <p className="text-muted-light mb-0 small">{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
