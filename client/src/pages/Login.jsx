import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaSignInAlt, FaUserShield } from "react-icons/fa";
import { toast } from "react-toastify";
import { useAuth } from "../hooks/useAuth";
import { extractApiError } from "../services/api";

const Login = ({ adminMode = false }) => {
  const { loginUser, loginAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (adminMode) {
        await loginAdmin({ email, password });
        toast.success("Admin signed in successfully");
        navigate("/admin", { replace: true });
      } else {
        await loginUser({ email, password });
        toast.success("Welcome back to IMovies!");
        const redirectTo = location.state?.from?.pathname || "/home";
        navigate(redirectTo, { replace: true });
      }
    } catch (error) {
      toast.error(extractApiError(error, "Invalid credentials"));
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="imovies-card p-4 p-md-5">
            <div className="text-center mb-4">
              <div className="mb-2 text-danger">
                {adminMode ? <FaUserShield size={32} /> : <FaSignInAlt size={32} />}
              </div>
              <h2 className="fw-bold mb-1">
                {adminMode ? "Admin Sign In" : "Sign In"}
              </h2>
              <p className="text-muted-light small mb-0">
                {adminMode
                  ? "Access the IMovies management console"
                  : "Sign in to book seats and view your tickets"}
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Email Address</label>
                <input
                  type="email"
                  className="form-control imovies-input"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Password</label>
                <div className="input-group">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control imovies-input"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="btn btn-imovies-outline"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-imovies w-100 py-2"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Submit"}
              </button>
            </form>

            <div className="mt-4 text-center small text-muted-light d-flex flex-column gap-2">
              {!adminMode ? (
                <>
                  <span>
                    New to IMovies?{" "}
                    <Link to="/register" className="text-danger fw-semibold">
                      Create an account
                    </Link>
                  </span>
                  <span>
                    Are you an administrator?{" "}
                    <Link to="/admin/login" className="text-white fw-semibold">
                      Admin Login
                    </Link>
                  </span>
                </>
              ) : (
                <>
                  <span>
                    Need an admin account?{" "}
                    <Link to="/admin/register" className="text-danger fw-semibold">
                      Admin Register
                    </Link>
                  </span>
                  <span>
                    Standard user?{" "}
                    <Link to="/login" className="text-white fw-semibold">
                      User Sign In
                    </Link>
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
