import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCalendarPlus } from "react-icons/fa";
import { toast } from "react-toastify";
import api, { extractApiError } from "../services/api";
import Loader from "../components/Loader";

const AddShow = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [formData, setFormData] = useState({
    theatreId: "",
    movieId: "",
    showDate: "",
    showTime: "",
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadOptions = async () => {
      setLoading(true);
      try {
        const [moviesRes, theatresRes] = await Promise.all([
          api.get("/api/movie/getmovies"),
          api.get("/api/theatre/gettheatres"),
        ]);
        const loadedMovies = moviesRes.data.movies || [];
        const loadedTheatres = theatresRes.data.theatres || [];
        setMovies(loadedMovies);
        setTheatres(loadedTheatres);
        setFormData((prev) => ({
          ...prev,
          movieId: loadedMovies[0]?._id || "",
          theatreId: loadedTheatres[0]?._id || "",
        }));
      } catch (error) {
        toast.error(extractApiError(error, "Failed to load movies or theatres"));
      } finally {
        setLoading(false);
      }
    };
    loadOptions();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/api/shows/addshow", formData);
      toast.success("Show scheduled successfully!");
      navigate("/admin");
    } catch (error) {
      toast.error(extractApiError(error, "Failed to schedule show"));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader message="Loading movies and theatres..." />;

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="imovies-card p-4 p-md-5">
            <h3 className="fw-bold mb-4 d-flex align-items-center gap-2">
              <FaCalendarPlus className="text-danger" /> Add New Show
            </h3>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Select Theatre</label>
                <select
                  name="theatreId"
                  className="form-select imovies-input"
                  value={formData.theatreId}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Choose Theatre --</option>
                  {theatres.map((t) => (
                    <option key={t._id} value={t._id}>
                      {t.theatreName} ({t.location})
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Select Movie</label>
                <select
                  name="movieId"
                  className="form-select imovies-input"
                  value={formData.movieId}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Choose Movie --</option>
                  {movies.map((m) => (
                    <option key={m._id} value={m._id}>
                      {m.movieName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Show Date</label>
                <input
                  type="date"
                  name="showDate"
                  className="form-control imovies-input"
                  value={formData.showDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Show Time</label>
                <input
                  type="time"
                  name="showTime"
                  className="form-control imovies-input"
                  value={formData.showTime}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-imovies w-100 py-2"
                disabled={submitting}
              >
                {submitting ? "Scheduling Show..." : "Submit"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddShow;
