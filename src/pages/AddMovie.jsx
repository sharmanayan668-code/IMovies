import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaFilm } from "react-icons/fa";
import { toast } from "react-toastify";
import api, { extractApiError } from "../services/api";

const AddMovie = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    movieName: "",
    description: "",
    genres: "",
    releaseDate: "",
    runtime: "",
    certification: "UA",
    trailerUrl: "",
    posterImage: "",
  });
  const [posterFile, setPosterFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "posterImage" && !posterFile) {
      setPreviewUrl(value);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPosterFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!posterFile && !formData.posterImage.trim()) {
      toast.warning("Please upload a poster image or provide a poster URL");
      return;
    }

    setSubmitting(true);
    try {
      const payload = new FormData();
      Object.entries(formData).forEach(([key, val]) => {
        payload.append(key, val);
      });
      if (posterFile) {
        payload.append("poster", posterFile);
      }

      await api.post("/api/movie/addmovie", payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Movie added successfully!");
      navigate("/admin");
    } catch (error) {
      toast.error(extractApiError(error, "Failed to add movie"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="imovies-card p-4 p-md-5">
            <h3 className="fw-bold mb-4 d-flex align-items-center gap-2">
              <FaFilm className="text-danger" /> Add New Movie
            </h3>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Movie Name</label>
                  <input
                    type="text"
                    name="movieName"
                    className="form-control imovies-input"
                    placeholder="e.g. OG"
                    value={formData.movieName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Genres (comma separated)
                  </label>
                  <input
                    type="text"
                    name="genres"
                    className="form-control imovies-input"
                    placeholder="Action, Drama, Thriller"
                    value={formData.genres}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    name="description"
                    rows={3}
                    className="form-control imovies-input"
                    placeholder="Enter movie storyline..."
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Release Date</label>
                  <input
                    type="date"
                    name="releaseDate"
                    className="form-control imovies-input"
                    value={formData.releaseDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Runtime</label>
                  <input
                    type="text"
                    name="runtime"
                    className="form-control imovies-input"
                    placeholder="e.g. 2h 35m"
                    value={formData.runtime}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Certification</label>
                  <select
                    name="certification"
                    className="form-select imovies-input"
                    value={formData.certification}
                    onChange={handleChange}
                  >
                    <option value="U">U</option>
                    <option value="UA">UA</option>
                    <option value="A">A</option>
                    <option value="S">S</option>
                  </select>
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Trailer URL</label>
                  <input
                    type="url"
                    name="trailerUrl"
                    className="form-control imovies-input"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={formData.trailerUrl}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Upload Poster Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-control imovies-input"
                    onChange={handleFileChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Or Poster Image URL
                  </label>
                  <input
                    type="url"
                    name="posterImage"
                    className="form-control imovies-input"
                    placeholder="https://..."
                    value={formData.posterImage}
                    onChange={handleChange}
                  />
                </div>

                {previewUrl && (
                  <div className="col-12">
                    <img
                      src={previewUrl}
                      alt="Poster preview"
                      className="rounded-3 border border-secondary border-opacity-25"
                      style={{ height: "160px", objectFit: "cover" }}
                    />
                  </div>
                )}

                <div className="col-12 pt-2">
                  <button
                    type="submit"
                    className="btn btn-imovies px-4"
                    disabled={submitting}
                  >
                    {submitting ? "Adding Movie..." : "Add Movie"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddMovie;
