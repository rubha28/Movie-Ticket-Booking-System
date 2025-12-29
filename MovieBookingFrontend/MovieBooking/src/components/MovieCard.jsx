import React from "react";
import "./MovieCard.css";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
    
      <img
        src={movie.posterUrl}
        alt="test"
        style={{ width: "200px", border: "2px solid red" }}
      />

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>⭐ {movie.rating}</p>
        <p>{movie.genre}</p>
      </div>
    </div>
  );
}

export default MovieCard;
