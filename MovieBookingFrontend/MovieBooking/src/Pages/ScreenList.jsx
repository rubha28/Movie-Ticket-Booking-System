import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";
import "./ScreenList.css";  

function ScreenList() {
  const navigate = useNavigate();
  const [screens, setScreens] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/screens/all")
      .then((res) => {
        setScreens(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching screens:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="screen-container">
      <Link to="/">
        <button className="back-btn">⬅ Back to Home</button>
      </Link>

      <h1 className="page-title">🎬 Screen List</h1>

      {loading && <p className="loading">Loading screens...</p>}
      {!loading && screens.length === 0 && <p>No screens available.</p>}

      <div className="screen-grid">
        {screens.map((screen) => (
          <div className="screen-card" key={screen.screenId}>
            <div className="screen-header">
              <h2>{screen.screenName}</h2>
              <span className="theater-badge">{screen.theater?.name}</span>
            </div>

            <div className="seat-info">
              <p>🪑 Total Seats</p>
              <div className="seat-bar">
                <div
                  className="seat-fill"
                  style={{
                    width: `${Math.min(
                      (screen.totalSeats / 250) * 100,
                      100
                    )}%`,
                  }}
                ></div>
              </div>
              <span>{screen.totalSeats} seats</span>
            </div>

            <div className="location">
              {/* <p>📍 {screen.theater?.city}</p> */}
              <p>🗺️ {screen.theater?.city}</p>  {/* Map */}
              <p className="address">{screen.theater?.address}</p>
            </div>

            <button
              className="view-btn"
              onClick={() => navigate(`/shows/${screen.screenId}`)}
            >
              🎟 View Shows
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ScreenList;
