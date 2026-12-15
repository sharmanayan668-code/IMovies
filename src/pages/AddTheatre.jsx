import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBuilding } from "react-icons/fa";
import { toast } from "react-toastify";
import api, { extractApiError } from "../services/api";

const AddTheatre = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    theatreName: "",
    location: "",
    balconySeatPrice: 260,
    balconySeats: 40,
    middleSeatPrice: 175,
    middleSeats: 60,
    lowerSeatPrice: 130,
    lowerSeats: 60,
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/api/theatre/addtheatre", formData);
      toast.success("Theatre added successfully!");
      navigate("/admin");
    } catch (error) {
      toast.error(extractApiError(error, "Failed to add theatre"));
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
              <FaBuilding className="text-danger" /> Add New Theatre
            </h3>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Theatre Name</label>
                  <input
                    type="text"
                    name="theatreName"
                    className="form-control imovies-input"
                    placeholder="e.g. Srinivasa"
                    value={formData.theatreName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Theatre Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    className="form-control imovies-input"
                    placeholder="e.g. Hyderabad"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Balcony Seat Price (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="balconySeatPrice"
                    className="form-control imovies-input"
                    value={formData.balconySeatPrice}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Balcony Seat Count
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="balconySeats"
                    className="form-control imovies-input"
                    value={formData.balconySeats}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Middle Seat Price (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="middleSeatPrice"
                    className="form-control imovies-input"
                    value={formData.middleSeatPrice}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Middle Seat Count
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="middleSeats"
                    className="form-control imovies-input"
                    value={formData.middleSeats}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Lower Seat Price (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="lowerSeatPrice"
                    className="form-control imovies-input"
                    value={formData.lowerSeatPrice}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Lower Seat Count
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="lowerSeats"
                    className="form-control imovies-input"
                    value={formData.lowerSeats}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12 pt-2">
                  <button
                    type="submit"
                    className="btn btn-imovies px-4"
                    disabled={submitting}
                  >
                    {submitting ? "Adding Theatre..." : "Add Theatre"}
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

export default AddTheatre;
