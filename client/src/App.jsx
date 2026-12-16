import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "./hooks/useAuth";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { AdminRoute, ProtectedRoute } from "./components/ProtectedRoutes";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import MovieShows from "./pages/MovieShows";
import SeatSelection from "./pages/SeatSelection";
import Bookings from "./pages/Bookings";
import Favorites from "./pages/Favorites";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import AddMovie from "./pages/AddMovie";
import AddTheatre from "./pages/AddTheatre";
import AddShow from "./pages/AddShow";
import AdminBookings from "./pages/AdminBookings";

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/admin/login" element={<Login adminMode />} />
              <Route path="/admin/register" element={<Register adminMode />} />

              <Route path="/home" element={<Home />} />
              <Route path="/movie/:id" element={<MovieDetails />} />
              <Route path="/shows/:movieName" element={<MovieShows />} />

              <Route
                path="/seat-selection/:showId"
                element={
                  <ProtectedRoute>
                    <SeatSelection />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/bookings"
                element={
                  <ProtectedRoute>
                    <Bookings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/favorites"
                element={
                  <ProtectedRoute>
                    <Favorites />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <Admin />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/add-movie"
                element={
                  <AdminRoute>
                    <AddMovie />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/add-theatre"
                element={
                  <AdminRoute>
                    <AddTheatre />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/add-show"
                element={
                  <AdminRoute>
                    <AddShow />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/bookings"
                element={
                  <AdminRoute>
                    <AdminBookings />
                  </AdminRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          theme="dark"
          hideProgressBar={false}
          newestOnTop
        />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
