import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBuilding,
  FaCalendarAlt,
  FaFilm,
  FaPlus,
  FaTicketAlt,
  FaTrash,
} from "react-icons/fa";
import { toast } from "react-toastify";
import api, {
  extractApiError,
  formatShowDate,
  formatShowTime,
} from "../services/api";
import Loader from "../components/Loader";

const Admin = () => {
  const [stats, setStats] = useState({
    totalMovies: 0,
    totalTheatres: 0,
    totalShows: 0,
    totalBookings: 0,
    totalRevenue: 0,
  });
  const [shows, setShows] = useState([]);
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [activeTab, setActiveTab] = useState("shows");
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [statsRes, showsRes, moviesRes, theatresRes] = await Promise.all([
        api.get("/api/admin/stats"),
        api.get("/api/shows/getshows"),
        api.get("/api/movie/getmovies"),
        api.get("/api/theatre/gettheatres"),
      ]);
      setStats(statsRes.data.stats || {});
      setShows(showsRes.data.shows || []);
      setMovies(moviesRes.data.movies || []);
      setTheatres(theatresRes.data.theatres || []);
    } catch (error) {
      toast.error(extractApiError(error, "Failed to load admin dashboard"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleDeleteShow = async (id) => {
    try {
      await api.delete(`/api/shows/delete/${id}`);
      toast.success("Show deleted");
      loadDashboard();
    } catch (error) {
      toast.error(extractApiError(error, "Could not delete show"));
    }
  };

  const handleDeleteMovie = async (id) => {
    try {
      await api.delete(`/api/movie/delete/${id}`);
      toast.success("Movie deleted");
      loadDashboard();
    } catch (error) {
      toast.error(extractApiError(error, "Could not delete movie"));
    }
  };

  const handleDeleteTheatre = async (id) => {
    try {
      await api.delete(`/api/theatre/delete/${id}`);
      toast.success("Theatre deleted");
      loadDashboard();
    } catch (error) {
      toast.error(extractApiError(error, "Could not delete theatre"));
    }
  };

  if (loading) return <Loader message="Loading admin dashboard..." />;

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Admin Dashboard</h2>
          <p className="text-muted-light small mb-0">
            Manage movies, theatres, shows, and platform bookings
          </p>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <Link to="/admin/add-movie" className="btn btn-imovies btn-sm">
            <FaPlus className="me-1" /> Add Movie
          </Link>
          <Link to="/admin/add-theatre" className="btn btn-imovies-outline btn-sm">
            <FaPlus className="me-1" /> Add Theatre
          </Link>
          <Link to="/admin/add-show" className="btn btn-imovies-outline btn-sm">
            <FaPlus className="me-1" /> Add Show
          </Link>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-lg-3">
          <div className="imovies-card p-4">
            <FaFilm className="text-danger mb-2" size={22} />
            <h3 className="fw-bold mb-0">{stats.totalMovies}</h3>
            <small className="text-muted-light">Total Movies</small>
          </div>
        </div>
        <div className="col-sm-6 col-lg-3">
          <div className="imovies-card p-4">
            <FaBuilding className="text-danger mb-2" size={22} />
            <h3 className="fw-bold mb-0">{stats.totalTheatres}</h3>
            <small className="text-muted-light">Total Theatres</small>
          </div>
        </div>
        <div className="col-sm-6 col-lg-3">
          <div className="imovies-card p-4">
            <FaCalendarAlt className="text-danger mb-2" size={22} />
            <h3 className="fw-bold mb-0">{stats.totalShows}</h3>
            <small className="text-muted-light">Active Shows</small>
          </div>
        </div>
        <div className="col-sm-6 col-lg-3">
          <Link to="/admin/bookings" className="imovies-card p-4 d-block">
            <FaTicketAlt className="text-danger mb-2" size={22} />
            <h3 className="fw-bold mb-0">{stats.totalBookings}</h3>
            <small className="text-muted-light">
              Bookings (₹{stats.totalRevenue || 0})
            </small>
          </Link>
        </div>
      </div>

      <div className="d-flex gap-2 mb-3">
        <button
          type="button"
          className={`btn btn-sm ${
            activeTab === "shows" ? "btn-imovies" : "btn-imovies-outline"
          }`}
          onClick={() => setActiveTab("shows")}
        >
          Manage Shows ({shows.length})
        </button>
        <button
          type="button"
          className={`btn btn-sm ${
            activeTab === "movies" ? "btn-imovies" : "btn-imovies-outline"
          }`}
          onClick={() => setActiveTab("movies")}
        >
          Manage Movies ({movies.length})
        </button>
        <button
          type="button"
          className={`btn btn-sm ${
            activeTab === "theatres" ? "btn-imovies" : "btn-imovies-outline"
          }`}
          onClick={() => setActiveTab("theatres")}
        >
          Manage Theatres ({theatres.length})
        </button>
      </div>

      <div className="imovies-card p-3 p-md-4">
        {activeTab === "shows" && (
          <div className="table-responsive">
            <table className="table table-dark-imovies align-middle mb-0">
              <thead>
                <tr>
                  <th>Movie</th>
                  <th>Theatre</th>
                  <th>Show Date</th>
                  <th>Show Time</th>
                  <th>Booked</th>
                  <th className="text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {shows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center text-muted-light py-4">
                      No shows scheduled yet.
                    </td>
                  </tr>
                ) : (
                  shows.map((s) => (
                    <tr key={s._id}>
                      <td className="fw-semibold">{s.movieName}</td>
                      <td>{s.theatreName}</td>
                      <td>{formatShowDate(s.showDate)}</td>
                      <td>{formatShowTime(s.showTime)}</td>
                      <td>{s.ticketsData?.bookedSeats?.length || 0}</td>
                      <td className="text-end">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteShow(s._id)}
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "movies" && (
          <div className="table-responsive">
            <table className="table table-dark-imovies align-middle mb-0">
              <thead>
                <tr>
                  <th>Movie Name</th>
                  <th>Genres</th>
                  <th>Release Date</th>
                  <th>Runtime</th>
                  <th>Rating</th>
                  <th className="text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {movies.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center text-muted-light py-4">
                      No movies added yet.
                    </td>
                  </tr>
                ) : (
                  movies.map((m) => (
                    <tr key={m._id}>
                      <td className="fw-semibold">{m.movieName}</td>
                      <td>{(m.genres || []).join(", ")}</td>
                      <td>{formatShowDate(m.releaseDate)}</td>
                      <td>{m.runtime}</td>
                      <td>{m.certification}</td>
                      <td className="text-end">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteMovie(m._id)}
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "theatres" && (
          <div className="table-responsive">
            <table className="table table-dark-imovies align-middle mb-0">
              <thead>
                <tr>
                  <th>Theatre</th>
                  <th>Location</th>
                  <th>Balcony</th>
                  <th>Middle</th>
                  <th>Lower</th>
                  <th className="text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {theatres.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center text-muted-light py-4">
                      No theatres added yet.
                    </td>
                  </tr>
                ) : (
                  theatres.map((t) => (
                    <tr key={t._id}>
                      <td className="fw-semibold">{t.theatreName}</td>
                      <td>{t.location}</td>
                      <td>
                        {t.balconySeats} (₹{t.balconySeatPrice})
                      </td>
                      <td>
                        {t.middleSeats} (₹{t.middleSeatPrice})
                      </td>
                      <td>
                        {t.lowerSeats} (₹{t.lowerSeatPrice})
                      </td>
                      <td className="text-end">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteTheatre(t._id)}
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
