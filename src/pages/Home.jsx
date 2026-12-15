import { useEffect, useMemo, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { toast } from "react-toastify";
import api, { extractApiError } from "../services/api";
import { useAuth } from "../hooks/useAuth";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

const Home = () => {
  const { isAuthenticated, isAdmin } = useAuth();
  const [movies, setMovies] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/api/movie/getmovies");
      setMovies(data.movies || []);

      if (isAuthenticated && !isAdmin) {
        try {
          const favRes = await api.get("/api/favorite/get");
          const ids = new Set(
            (favRes.data.favorites || []).map((f) => f.movieId?._id)
          );
          setFavoriteIds(ids);
        } catch {
          // Ignore favorites failure on public load
        }
      }
    } catch (error) {
      toast.error(extractApiError(error, "Failed to load movies"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [isAuthenticated, isAdmin]);

  const genres = useMemo(() => {
    const all = new Set(["All"]);
    movies.forEach((m) => (m.genres || []).forEach((g) => all.add(g)));
    return Array.from(all);
  }, [movies]);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch = movie.movieName
        ?.toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchesGenre =
        selectedGenre === "All" ||
        (movie.genres || []).some(
          (g) => g.toLowerCase() === selectedGenre.toLowerCase()
        );
      return matchesSearch && matchesGenre;
    });
  }, [movies, search, selectedGenre]);

  const handleToggleFavorite = async (movieId) => {
    if (!isAuthenticated) {
      toast.info("Please sign in to save favorite movies");
      return;
    }

    const isFav = favoriteIds.has(movieId);
    try {
      if (isFav) {
        await api.delete(`/api/favorite/remove/${movieId}`);
        setFavoriteIds((prev) => {
          const next = new Set(prev);
          next.delete(movieId);
          return next;
        });
        toast.info("Removed from favorites");
      } else {
        await api.post("/api/favorite/add", { movieId });
        setFavoriteIds((prev) => new Set(prev).add(movieId));
        toast.success("Added to favorites");
      }
    } catch (error) {
      toast.error(extractApiError(error, "Could not update favorites"));
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Available Movies</h2>
          <p className="text-muted-light mb-0 small">
            Pick a movie to check showtimes and reserve your seats
          </p>
        </div>

        <div className="position-relative" style={{ minWidth: "280px" }}>
          <FaSearch
            className="position-absolute text-muted-light"
            style={{ top: "50%", left: "14px", transform: "translateY(-50%)" }}
          />
          <input
            type="text"
            className="form-control imovies-input ps-5"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {genres.length > 1 && (
        <div className="d-flex flex-wrap gap-2 mb-4">
          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => setSelectedGenre(genre)}
              className={`btn btn-sm rounded-pill px-3 ${
                selectedGenre === genre
                  ? "btn-imovies"
                  : "btn-imovies-outline"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <Loader message="Loading movies..." />
      ) : filteredMovies.length === 0 ? (
        <div className="imovies-card p-5 text-center">
          <h5 className="fw-bold mb-2">No Movies Found</h5>
          <p className="text-muted-light mb-0">
            Try adjusting your search or check back once an admin adds new
            releases.
          </p>
        </div>
      ) : (
        <div className="row g-4">
          {filteredMovies.map((movie) => (
            <div key={movie._id} className="col-sm-6 col-md-4 col-lg-3">
              <MovieCard
                movie={movie}
                isFavorite={favoriteIds.has(movie._id)}
                onToggleFavorite={!isAdmin ? handleToggleFavorite : undefined}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
