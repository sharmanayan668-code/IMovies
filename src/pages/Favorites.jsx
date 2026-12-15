import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";
import api, { extractApiError } from "../services/api";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/api/favorite/get");
      setFavorites(data.favorites || []);
    } catch (error) {
      toast.error(extractApiError(error, "Failed to load favorites"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleRemoveFavorite = async (movieId) => {
    try {
      await api.delete(`/api/favorite/remove/${movieId}`);
      setFavorites((prev) => prev.filter((item) => item.movieId?._id !== movieId));
      toast.info("Removed from favorites");
    } catch (error) {
      toast.error(extractApiError(error, "Could not remove favorite"));
    }
  };

  return (
    <div className="container py-4">
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Your Favorites</h2>
        <p className="text-muted-light small mb-0">
          Movies you have saved to watch and book later
        </p>
      </div>

      {loading ? (
        <Loader message="Loading your favorite movies..." />
      ) : favorites.length === 0 ? (
        <div className="imovies-card p-5 text-center">
          <FaHeart size={36} className="text-danger mb-3" />
          <h5 className="fw-bold mb-2">No Favorite Movies Yet</h5>
          <p className="text-muted-light mb-3">
            Tap the heart icon on any movie card to save it here.
          </p>
          <Link to="/home" className="btn btn-imovies">
            Explore Movies
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {favorites.map((fav) => (
            <div key={fav._id} className="col-sm-6 col-md-4 col-lg-3">
              <MovieCard
                movie={fav.movieId}
                isFavorite
                onToggleFavorite={handleRemoveFavorite}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
