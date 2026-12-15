import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaTicketAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import api, {
  extractApiError,
  formatShowDate,
  formatShowTime,
} from "../services/api";
import SeatLayout from "../components/SeatLayout";
import Loader from "../components/Loader";

const SeatSelection = () => {
  const { showId } = useParams();
  const navigate = useNavigate();

  const [show, setShow] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const fetchShow = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/api/shows/show/${showId}`);
        setShow(data.show);
      } catch (error) {
        toast.error(extractApiError(error, "Failed to load show seats"));
      } finally {
        setLoading(false);
      }
    };
    fetchShow();
  }, [showId]);

  const handleToggleSeat = (seatNumber, tier, price) => {
    setSelectedSeats((prev) => {
      const exists = prev.some((s) => s.seatNumber === seatNumber);
      if (exists) {
        return prev.filter((s) => s.seatNumber !== seatNumber);
      }
      return [...prev, { seatNumber, tier, price }].sort(
        (a, b) => a.seatNumber - b.seatNumber
      );
    });
  };

  const totalPrice = useMemo(
    () => selectedSeats.reduce((sum, item) => sum + item.price, 0),
    [selectedSeats]
  );

  const handleConfirmBooking = async () => {
    if (selectedSeats.length === 0) {
      toast.warning("Please select at least one seat");
      return;
    }

    setBookingLoading(true);
    try {
      await api.post("/api/bookings/create", {
        showId: show.showId,
        seats: selectedSeats.map((s) => s.seatNumber),
      });
      toast.success("Booking confirmed! Enjoy your movie.");
      navigate("/bookings");
    } catch (error) {
      toast.error(extractApiError(error, "Booking failed"));
      // Refresh show seat state in case seats were just booked
      try {
        const { data } = await api.get(`/api/shows/show/${showId}`);
        setShow(data.show);
        setSelectedSeats([]);
      } catch {
        // ignore
      }
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return <Loader message="Loading theatre seat layout..." />;
  if (!show) {
    return (
      <div className="container py-5 text-center">
        <h4>Show not found</h4>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="imovies-card p-4">
            <div className="mb-4 pb-3 border-bottom border-secondary border-opacity-25">
              <h3 className="fw-bold mb-1">{show.movieName}</h3>
              <div className="d-flex flex-wrap gap-3 text-muted-light small">
                <span>
                  <FaMapMarkerAlt className="text-danger me-1" />
                  {show.theatreName}
                </span>
                <span>
                  <FaCalendarAlt className="text-danger me-1" />
                  {formatShowDate(show.showDate)}
                </span>
                <span>
                  <FaClock className="text-danger me-1" />
                  {formatShowTime(show.showTime)}
                </span>
              </div>
            </div>

            <SeatLayout
              ticketsData={show.ticketsData}
              selectedSeats={selectedSeats.map((s) => s.seatNumber)}
              onToggleSeat={handleToggleSeat}
            />
          </div>
        </div>

        <div className="col-lg-4">
          <div className="imovies-card p-4 position-sticky" style={{ top: "90px" }}>
            <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
              <FaTicketAlt className="text-danger" /> Booking Summary
            </h5>

            <div className="mb-3 small text-muted-light">
              <div>
                Movie: <strong className="text-white">{show.movieName}</strong>
              </div>
              <div>
                Theatre: <strong className="text-white">{show.theatreName}</strong>
              </div>
              <div>
                Showtime:{" "}
                <strong className="text-white">
                  {formatShowDate(show.showDate)} • {formatShowTime(show.showTime)}
                </strong>
              </div>
            </div>

            <hr className="border-secondary border-opacity-25" />

            {selectedSeats.length === 0 ? (
              <p className="text-muted-light small">
                Select seats from Balcony, Middle, or Lower sections to calculate
                the total price.
              </p>
            ) : (
              <div className="mb-3">
                <div className="small text-muted-light mb-2">
                  Selected Seats ({selectedSeats.length}):
                </div>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {selectedSeats.map((seat) => (
                    <span key={seat.seatNumber} className="genre-pill">
                      #{seat.seatNumber} ({seat.tier} ₹{seat.price})
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="d-flex justify-content-between align-items-center py-3 border-top border-secondary border-opacity-25 mb-3">
              <span className="fw-semibold">Total Price</span>
              <span className="fs-4 fw-bold text-danger">₹{totalPrice}</span>
            </div>

            <button
              type="button"
              className="btn btn-imovies w-100 py-2"
              disabled={selectedSeats.length === 0 || bookingLoading}
              onClick={handleConfirmBooking}
            >
              {bookingLoading ? "Confirming Booking..." : "Confirm Booking"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
