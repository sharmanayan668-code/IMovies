# IMovies — Full Stack MERN Movie Ticket Booking System

IMovies is a production-ready MERN (MongoDB, Express.js, React.js, Node.js) Movie Ticket Booking Platform built with MVC architecture, JWT authentication, role-based access control (User & Admin), interactive tiered seat selection (Balcony, Middle, Lower), and dark cinema UI.

## Features

### User Module
- **Authentication**: Register, Login, JWT session persistence, Profile management
- **Movie Discovery**: Browse movies, live search, genre filters, movie details, YouTube trailers, audience reviews
- **Favorites**: Save and manage favorite movies
- **Ticket Booking**: View available theatre showtimes, interactive seat layout with Balcony/Middle/Lower pricing, atomic seat reservation (prevents double-booking), and Booking History

### Admin Module
- **Admin Auth**: Separate Admin Registration & Login (`/admin/login`, `/admin/register`)
- **Dashboard**: Live stats for Movies, Theatres, Shows, Bookings, and Revenue
- **Movie Management**: Add movies (file upload or image URL) and delete movies
- **Theatre Management**: Configure theatre locations with custom Balcony, Middle, and Lower seat counts & prices
- **Show Management**: Schedule shows by linking theatres, movies, dates, and times
- **Booking Monitoring**: View all customer bookings across the platform

## Project Structure

```text
IMovies/
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── vercel.json
│   └── src/
│       ├── components/
│       │   ├── Footer.jsx
│       │   ├── Header.jsx
│       │   ├── Loader.jsx
│       │   ├── MovieCard.jsx
│       │   ├── ProtectedRoutes.jsx
│       │   └── SeatLayout.jsx
│       ├── hooks/
│       │   └── useAuth.jsx
│       ├── pages/
│       │   ├── AddMovie.jsx
│       │   ├── AddShow.jsx
│       │   ├── AddTheatre.jsx
│       │   ├── Admin.jsx
│       │   ├── AdminBookings.jsx
│       │   ├── Bookings.jsx
│       │   ├── Favorites.jsx
│       │   ├── Home.jsx
│       │   ├── Landing.jsx
│       │   ├── Login.jsx
│       │   ├── MovieDetails.jsx
│       │   ├── MovieShows.jsx
│       │   ├── Profile.jsx
│       │   ├── Register.jsx
│       │   └── SeatSelection.jsx
│       ├── services/
│       │   └── api.js
│       ├── styles/
│       │   └── main.scss
│       ├── App.jsx
│       └── main.jsx
└── server/
    ├── config/db.js
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── seed.js
    └── server.js
```

## Local Setup

### 1. Backend Setup (`server/`)
```bash
cd server
npm install
```
Update `server/.env` (copy from `server/.env.example`):
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_or_local_uri
JWT_SECRET=your_super_secret_key
CLIENT_URL=http://localhost:5173
```

Optional — seed demo movies, theatres, shows, and demo accounts:
```bash
npm run seed
```
Demo accounts created by `npm run seed`:
- **Admin**: `admin@imovies.com` / `admin123`
- **User**: `user@imovies.com` / `user123`

Start the backend server:
```bash
npm run dev
```

### 2. Frontend Setup (`client/`)
```bash
cd client
npm install
npm run dev
```
The frontend runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

## API Endpoints

- **Auth**: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/profile`, `PUT /api/auth/profile`
- **Admin**: `POST /api/admin/register`, `POST /api/admin/login`, `GET /api/admin/stats`
- **Movies**: `GET /api/movie/getmovies`, `GET /api/movie/:id`, `POST /api/movie/addmovie`, `DELETE /api/movie/delete/:id`
- **Theatres**: `GET /api/theatre/gettheatres`, `POST /api/theatre/addtheatre`, `DELETE /api/theatre/delete/:id`
- **Shows**: `GET /api/shows/getshows`, `GET /api/shows/getmovieshows/:movieName`, `GET /api/shows/show/:id`, `POST /api/shows/addshow`, `DELETE /api/shows/delete/:id`
- **Bookings**: `POST /api/bookings/create`, `GET /api/bookings/user`, `GET /api/bookings/all`
- **Favorites**: `POST /api/favorite/add`, `DELETE /api/favorite/remove/:movieId`, `GET /api/favorite/get`
- **Reviews**: `POST /api/review/add`, `GET /api/review/movie/:movieId`

## Deployment

### Backend (Render)
1. Push repository to GitHub.
2. Create a new **Web Service** on Render pointing to the `server` root directory.
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Add Environment Variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your Vercel frontend URL).

### Frontend (Vercel)
1. Import the repository in Vercel and set **Root Directory** to `client`.
2. Framework Preset: **Vite**.
3. Add Environment Variable: `VITE_API_URL=https://your-render-backend.onrender.com`.
4. Deploy (`client/vercel.json` handles SPA client routing).
