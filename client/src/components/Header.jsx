import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaFilm,
  FaHeart,
  FaSignOutAlt,
  FaTicketAlt,
  FaUserCircle,
  FaUserShield,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";

const Header = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar navbar-expand-lg imovies-navbar">
      <div className="container">
        <Link
          className="brand-logo"
          to={isAuthenticated ? (isAdmin ? "/admin" : "/home") : "/"}
          onClick={closeMenu}
        >
          <FaFilm className="text-danger" />
          <div>
            I<span>Movies</span>
          </div>
        </Link>

        <button
          className="navbar-toggler border-0 text-white"
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-1 mt-3 mt-lg-0">
            {!isAuthenticated && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/home" onClick={closeMenu}>
                    Movies
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login" onClick={closeMenu}>
                    Sign In
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className="nav-link"
                    to="/admin/login"
                    onClick={closeMenu}
                  >
                    <FaUserShield className="me-1" />
                    Admin
                  </NavLink>
                </li>
                <li className="nav-item ms-lg-2">
                  <Link
                    className="btn btn-imovies btn-sm px-3"
                    to="/register"
                    onClick={closeMenu}
                  >
                    Sign Up
                  </Link>
                </li>
              </>
            )}

            {isAuthenticated && !isAdmin && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/home" onClick={closeMenu}>
                    Movies
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className="nav-link"
                    to="/bookings"
                    onClick={closeMenu}
                  >
                    <FaTicketAlt className="me-1" />
                    Bookings
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className="nav-link"
                    to="/favorites"
                    onClick={closeMenu}
                  >
                    <FaHeart className="me-1" />
                    Favorites
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className="nav-link"
                    to="/profile"
                    onClick={closeMenu}
                  >
                    <FaUserCircle className="me-1" />
                    {user?.username || "Profile"}
                  </NavLink>
                </li>
                <li className="nav-item ms-lg-2">
                  <button
                    className="btn btn-imovies-outline btn-sm"
                    onClick={handleLogout}
                  >
                    <FaSignOutAlt className="me-1" />
                    Logout
                  </button>
                </li>
              </>
            )}

            {isAuthenticated && isAdmin && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/admin" end onClick={closeMenu}>
                    Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className="nav-link"
                    to="/admin/add-movie"
                    onClick={closeMenu}
                  >
                    Add Movie
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className="nav-link"
                    to="/admin/add-theatre"
                    onClick={closeMenu}
                  >
                    Add Theatre
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className="nav-link"
                    to="/admin/add-show"
                    onClick={closeMenu}
                  >
                    Add Show
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    className="nav-link"
                    to="/admin/bookings"
                    onClick={closeMenu}
                  >
                    Bookings
                  </NavLink>
                </li>
                <li className="nav-item ms-lg-2">
                  <button
                    className="btn btn-imovies-outline btn-sm"
                    onClick={handleLogout}
                  >
                    <FaSignOutAlt className="me-1" />
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
