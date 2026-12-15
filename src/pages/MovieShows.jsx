import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaTicketAlt,
} from "react-icons/fa";
import { toast } from "react-toastify";
import api, {
  extractApiError,
  formatShowDate,
  formatShowTime,
} from "../services/api";
import Loader from "../components/Loader";

const MovieShows = () => {
  const { movieName } = useParams();
  const decodedName = decodeURIComponent(movieName || "");
  const location = useLocation();
  const passedMovie = location.state?.movie;

  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShows = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(
          `/api/shows/getmovieshows/${encodeURIComponent(decodedName)}`
        );
        setShows(data.shows || []);
      } catch (error) {
        toast.error(extractApiError(error, "Failed to load movie shows"));
      } finally {
        setLoading(false);
      }
    };
    fetchShows();
  }, [decodedName]);

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <Link to="/home" className="text-muted-light small d-inline-flex align-items-center gap-1 mb-2">
            <FaArrowLeft /> Back to Movies
          </Link>
          <h2 className="fw-bold mb-0">
            Shows for {passedMovie?.movieName || decodedName}
          </h2>
        </div>
      </div>

      {loading ? (
        <Loader message="Fetching available shows..." />
      ) : shows.length === 0 ? (
        <div className="imovies-card p-5 text-center">
          <h5 className="fw-bold mb-2">No Shows Scheduled Yet</h5>
          <p className="text-muted-light mb-3">
            No showtimes are currently available for {decodedName}.
          </p>
          <Link to="/home" className="btn btn-imovies">
            Browse Other Movies
          </Link>
        </div>
      ) : (
        <div className="row g-3">
          {shows.map((show) => {
            const totalSeats =
              (show.ticketsData?.balconySeats || 0) +
              (show.ticketsData?.middleSeats || 0) +
              (show.ticketsData?.lowerSeats || 0);
            const bookedCount = show.ticketsData?.bookedSeats?.length || 0;
            const availableSeats = Math.max(0, totalSeats - bookedCount);

            return (
              <div key={show._id} className="col-md-6 col-lg-4">
                <div className="imovies-card p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="fw-bold mb-0 d-flex align-items-center gap-2">
                        <FaMapMarkerAlt className="text-danger" />
                        {show.theatreName}
                      </h5>
                      <span className="genre-pill">{availableSeats} seats left</span>
                    </div>

                    <div className="text-muted-light small d-flex flex-column gap-1 my-3">
                      <span>
                        <FaCalendarAlt className="text-danger me-2" />
                        {formatShowDate(show.showDate)}
                      </span>
                      <span>
                        <FaClock className="text-danger me-2" />
                        {formatShowTime(show.showTime)}
                      </span>
                    </div>

                    <div className="small text-muted-light mb-3">
                      Balcony ₹{show.ticketsData?.balconySeatPrice} • Middle ₹
                      {show.ticketsData?.middleSeatPrice} • Lower ₹
                      {show.ticketsData?.lowerSeatPrice}
                    </div>
                  </div>

                  <Link
                    to={`/seat-selection/${show._id}`}
                    className="btn btn-imovies w-100 d-flex align-items-center justify-content-center gap-2"
                  >
                    <FaTicketAlt /> Select Seats
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MovieShows;
