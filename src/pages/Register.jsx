import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaUserPlus, FaUserShield } from "react-icons/fa";
import { toast } from "react-toastify";
import { useAuth } from "../hooks/useAuth";
import { extractApiError } from "../services/api";

const Register = ({ adminMode = false }) => {
  const { registerUser, registerAdmin, loading } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const payload = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      };

      if (adminMode) {
        await registerAdmin(payload);
        toast.success("Admin account created!");
        navigate("/admin", { replace: true });
      } else {
        await registerUser(payload);
        toast.success("Account created successfully!");
        navigate("/home", { replace: true });
      }
    } catch (error) {
      toast.error(extractApiError(error, "Registration failed"));
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-5">
          <div className="imovies-card p-4 p-md-5">
            <div className="text-center mb-4">
              <div className="mb-2 text-danger">
                {adminMode ? <FaUserShield size={32} /> : <FaUserPlus size={32} />}
              </div>
              <h2 className="fw-bold mb-1">
                {adminMode ? "Admin Registration" : "Create Account"}
              </h2>
              <p className="text-muted-light small mb-0">
                {adminMode
                  ? "Register an IMovies administrator account"
                  : "Join IMovies to reserve your favorite cinema seats"}
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Username</label>
                <input
                  type="text"
                  name="username"
                  className="form-control imovies-input"
                  placeholder="Enter your name"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control imovies-input"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <div className="input-group">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="form-control imovies-input"
                    placeholder="At least 6 characters"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={6}
                    required
                  />
                  <button
                    type="button"
                    className="btn btn-imovies-outline"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Confirm Password
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  className="form-control imovies-input"
                  placeholder="Re-enter password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  minLength={6}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-imovies w-100 py-2"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Register"}
              </button>
            </form>

            <div className="mt-4 text-center small text-muted-light">
              Already have an account?{" "}
              <Link
                to={adminMode ? "/admin/login" : "/login"}
                className="text-danger fw-semibold"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
