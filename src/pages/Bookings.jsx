import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCalendarAlt,
  FaChair,
  FaClock,
  FaMapMarkerAlt,
  FaTicketAlt,
} from "react-icons/fa";
import { toast } from "react-toastify";
import api, {
  extractApiError,
  formatShowDate,
  formatShowTime,
  resolvePosterUrl,
} from "../services/api";
import Loader from "../components/Loader";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/api/bookings/user");
        setBookings(data.bookings || []);
      } catch (error) {
        toast.error(extractApiError(error, "Failed to load your bookings"));
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Your Bookings</h2>
          <p className="text-muted-light small mb-0">
            All your confirmed cinema tickets in one place
          </p>
        </div>
        <Link to="/home" className="btn btn-imovies-outline btn-sm">
          Book More Tickets
        </Link>
      </div>

      {loading ? (
        <Loader message="Loading your tickets..." />
      ) : bookings.length === 0 ? (
        <div className="imovies-card p-5 text-center">
          <FaTicketAlt size={36} className="text-danger mb-3" />
          <h5 className="fw-bold mb-2">No Bookings Yet</h5>
          <p className="text-muted-light mb-3">
            Explore running movies and reserve your favorite seats today.
          </p>
          <Link to="/home" className="btn btn-imovies">
            Browse Movies
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {bookings.map((booking) => (
            <div key={booking._id} className="col-md-6 col-lg-4">
              <div className="imovies-card p-3 h-100 d-flex gap-3">
                <img
                  src={resolvePosterUrl(booking.posterImage)}
                  alt={booking.movieName}
                  className="rounded-3 flex-shrink-0"
                  style={{ width: "95px", height: "140px", objectFit: "cover" }}
                />

                <div className="d-flex flex-column justify-content-between flex-grow-1 min-w-0">
                  <div>
                    <h5 className="fw-bold mb-1 text-truncate">
                      {booking.movieName}
                    </h5>
                    <div className="small text-muted-light d-flex flex-column gap-1">
                      <span>
                        <FaMapMarkerAlt className="text-danger me-1" />
                        {booking.theatreName}
                      </span>
                      <span>
                        <FaCalendarAlt className="text-danger me-1" />
                        {formatShowDate(booking.showDate)}
                      </span>
                      <span>
                        <FaClock className="text-danger me-1" />
                        {formatShowTime(booking.showTime)}
                      </span>
                      <span>
                        <FaChair className="text-danger me-1" />
                        Seats:{" "}
                        <strong className="text-white">
                          {(booking.ticketsData?.seats || []).join(", ")}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center pt-2 mt-2 border-top border-secondary border-opacity-25">
                    <small className="text-muted-light">
                      {booking.bookingId}
                    </small>
                    <span className="fw-bold text-danger">
                      {booking.totalPrice}₹
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookings;
