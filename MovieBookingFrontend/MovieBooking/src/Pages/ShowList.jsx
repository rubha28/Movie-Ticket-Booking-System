import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./ShowList.css";

const ShowList = () => {
  const { movieId, theaterId, screenId } = useParams();
  const [shows, setShows] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    let url = "";

     if (movieId) {
      // shows by movie
      url = `http://localhost:8080/api/shows/movie/${movieId}`;
  } else if (theaterId) {
      // Shows by theater
      url = `http://localhost:8080/api/shows/theater/${theaterId}`;
    } else if (screenId) {
      // Shows by screen
      url = `http://localhost:8080/api/shows/by-screen/${screenId}`;
    } else {
      // All shows
      url = `http://localhost:8080/api/shows/all`;
    }

    axios
      .get(url)
      .then((res) => setShows(res.data))
      .catch((err) => console.error("Error fetching shows:", err));
  }, [theaterId, screenId]);

  return (
    <div className="shows-wrapper">
      {shows.length === 0 && <p>No shows available</p>}

      {shows.map((show) => (
        <div
          key={show.showId}
          className="show-card"
          // onClick={() => navigate(`/book/${show.showId}`)}
          onClick={() => navigate(`/seats/${show.showId}`)}
        >
          <div className="show-icon">🎬</div>

          <h3 className="movie-title">
            {show.movie?.title}
          </h3>

          <p className="meta">
            {show.movie?.language} • {show.movie?.format}
          </p>

          <p><strong>Date:</strong> {show.showDate}</p>
          <p><strong>Time:</strong> {show.showTime}</p>

          <p className="show-price">₹{show.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ShowList;

  




