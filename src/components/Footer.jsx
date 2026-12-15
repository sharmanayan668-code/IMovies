import { FaFilm } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="imovies-footer py-4 mt-5">
      <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
        <div className="d-flex align-items-center gap-2 text-white fw-semibold">
          <FaFilm className="text-danger" />
          <span>IMovies</span>
        </div>
        <small className="text-muted-light">
          © {new Date().getFullYear()} IMovies Ticket Booking Platform. Built with MERN Stack.
        </small>
      </div>
    </footer>
  );
};

export default Footer;
