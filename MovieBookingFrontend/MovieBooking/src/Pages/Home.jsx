import { Link } from "react-router-dom";
import "../App.css";   // adjust path if needed
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">🎬 Movie Ticket Booking</h1>
      <p className="home-subtitle">
        Book your favorite movies anytime, anywhere
      </p>

      <div className="card-grid">
        <Link to="/movies" className="nav-card">🎥 Movies</Link>
        <Link to="/theaters" className="nav-card">🏛️ Theaters</Link>
        <Link to="/shows" className="nav-card">⏰ Shows</Link>
        <Link to="/screens" className="nav-card">📺 Screens</Link>
        <Link to="/seats" className="nav-card">💺 Seats</Link>
        <Link to="/bookings" className="nav-card">🎟️ Bookings</Link>
      </div>

      <footer className="home-footer">
        &copy; 2025 Movie Booking Inc.
      </footer>
       {/* <button className="home-btn">Book Now</button> */}
    </div>
  );
}

export default Home;

