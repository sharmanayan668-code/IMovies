import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaTicketAlt, FaUserCircle } from "react-icons/fa";
import { toast } from "react-toastify";
import api, { extractApiError, formatShowDate } from "../services/api";
import { useAuth } from "../hooks/useAuth";

const Profile = () => {
  const { user, updateUserSession } = useAuth();
  const [username, setUsername] = useState(user?.username || "");
  const [password, setPassword] = useState("");
  const [bookings, setBookings] = useState([]);
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const [bookingRes, favRes] = await Promise.all([
          api.get("/api/bookings/user"),
          api.get("/api/favorite/get"),
        ]);
        setBookings(bookingRes.data.bookings || []);
        setFavoritesCount((favRes.data.favorites || []).length);
      } catch {
        // ignore secondary errors
      }
    };
    fetchOverview();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { username };
      if (password.trim()) {
        payload.password = password;
      }
      const { data } = await api.put("/api/auth/profile", payload);
      updateUserSession(data.token, data.user);
      setPassword("");
      toast.success("Profile updated!");
    } catch (error) {
      toast.error(extractApiError(error, "Failed to update profile"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="imovies-card p-4">
            <div className="d-flex align-items-center gap-3 mb-4">
              <FaUserCircle size={48} className="text-danger" />
              <div>
                <h4 className="fw-bold mb-0">{user?.username}</h4>
                <small className="text-muted-light">{user?.email}</small>
              </div>
            </div>

            <form onSubmit={handleUpdate}>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Username</label>
                <input
                  type="text"
                  className="form-control imovies-input"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">
                  New Password (optional)
                </label>
                <input
                  type="password"
                  className="form-control imovies-input"
                  placeholder="Leave blank to keep current password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={6}
                />
              </div>

              <button
                type="submit"
                className="btn btn-imovies w-100"
                disabled={saving}
              >
                {saving ? "Saving..." : "Update Profile"}
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="row g-3 mb-4">
            <div className="col-6">
              <Link to="/bookings" className="imovies-card p-4 d-block">
                <FaTicketAlt className="text-danger mb-2" size={24} />
                <h3 className="fw-bold mb-0">{bookings.length}</h3>
                <small className="text-muted-light">Total Bookings</small>
              </Link>
            </div>
            <div className="col-6">
              <Link to="/favorites" className="imovies-card p-4 d-block">
                <FaHeart className="text-danger mb-2" size={24} />
                <h3 className="fw-bold mb-0">{favoritesCount}</h3>
                <small className="text-muted-light">Saved Favorites</small>
              </Link>
            </div>
          </div>

          <div className="imovies-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Recent Bookings</h5>
              <Link to="/bookings" className="small text-danger fw-semibold">
                View All
              </Link>
            </div>

            {bookings.length === 0 ? (
              <p className="text-muted-light mb-0 small">
                You haven&apos;t booked any tickets yet.
              </p>
            ) : (
              <div className="d-flex flex-column gap-2">
                {bookings.slice(0, 4).map((b) => (
                  <div
                    key={b._id}
                    className="p-3 rounded-3 bg-dark bg-opacity-25 d-flex justify-content-between align-items-center"
                  >
                    <div>
                      <div className="fw-semibold">{b.movieName}</div>
                      <small className="text-muted-light">
                        {b.theatreName} • {formatShowDate(b.showDate)} • Seats:{" "}
                        {(b.ticketsData?.seats || []).join(", ")}
                      </small>
                    </div>
                    <span className="fw-bold text-danger">₹{b.totalPrice}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
