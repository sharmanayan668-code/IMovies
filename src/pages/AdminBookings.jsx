import { useEffect, useState } from "react";
import { FaTicketAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import api, {
  extractApiError,
  formatShowDate,
  formatShowTime,
} from "../services/api";
import Loader from "../components/Loader";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllBookings = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/api/bookings/all");
        setBookings(data.bookings || []);
      } catch (error) {
        toast.error(extractApiError(error, "Failed to load bookings"));
      } finally {
        setLoading(false);
      }
    };
    fetchAllBookings();
  }, []);

  return (
    <div className="container py-4">
      <div className="mb-4">
        <h2 className="fw-bold mb-1 d-flex align-items-center gap-2">
          <FaTicketAlt className="text-danger" /> All Customer Bookings
        </h2>
        <p className="text-muted-light small mb-0">
          Monitor every ticket booked across all theatres and shows
        </p>
      </div>

      {loading ? (
        <Loader message="Loading customer bookings..." />
      ) : (
        <div className="imovies-card p-3 p-md-4">
          <div className="table-responsive">
            <table className="table table-dark-imovies align-middle mb-0">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>User Email</th>
                  <th>Movie</th>
                  <th>Theatre</th>
                  <th>Showtime</th>
                  <th>Seats</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center text-muted-light py-4">
                      No customer bookings recorded yet.
                    </td>
                  </tr>
                ) : (
                  bookings.map((b) => (
                    <tr key={b._id}>
                      <td className="small text-muted-light">{b.bookingId}</td>
                      <td>{b.userEmail}</td>
                      <td className="fw-semibold">{b.movieName}</td>
                      <td>{b.theatreName}</td>
                      <td>
                        {formatShowDate(b.showDate)} • {formatShowTime(b.showTime)}
                      </td>
                      <td>{(b.ticketsData?.seats || []).join(", ")}</td>
                      <td className="fw-bold text-danger">₹{b.totalPrice}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBookings;
