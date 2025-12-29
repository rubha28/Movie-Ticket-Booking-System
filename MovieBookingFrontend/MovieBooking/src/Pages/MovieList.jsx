// import  { useEffect, useState } from "react";
import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";
import MovieCard from "../components/MovieCard";
import "./MovieList.css";

//  asset imports
import inceptionPoster from "../assets/inception-image.png";
import kgfPoster from "../assets/kgf-image.png";
import leoPoster from "../assets/Leo-image.png";
import vikramPoster from "../assets/vikram-image.png";
import goodNightPoster from "../assets/GoodNight-image.png";
import kantaraPoster from "../assets/Kantara-image.png";
import nintySixPoster from "../assets/96-image.png";
import darkKnightPoster from "../assets/darkKnight-image.png";
import porThozlilPoster from "../assets/PorThozhil-image.png";
import shutterIslandPoster from "../assets/Shutter-island.png";

//  title must EXACTLY match backend
const posterMap = {
  "Inception": inceptionPoster,
  "KGF Chapter 2": kgfPoster,
  "Leo": leoPoster,
  "Vikram": vikramPoster,
  "Good Night": goodNightPoster,
  "Kantara": kantaraPoster,
  "96": nintySixPoster,
  "The Dark Knight": darkKnightPoster,
  "Por Thozhil": porThozlilPoster,
  "Shutter Island": shutterIslandPoster,
};


function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const sliderRef = useRef(null);

  useEffect(() => {
    API.get("/movies/all")
      .then((res) => {
        const moviesWithPoster = res.data.map((movie) => ({
          ...movie,
          posterUrl:
            posterMap[movie.title] ||
            "https://via.placeholder.com/200x300?text=No+Image",
        }));

        setMovies(moviesWithPoster);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const scrollLeft = () => {
    sliderRef.current.scrollLeft -= 400;
  };

  const scrollRight = () => {
    sliderRef.current.scrollLeft += 400;
  };

  return (
    <div className="movies-page">

      {/* HEADER */}
      <div className="movie-header">
        <h2>🎬 Available Movies</h2>
        <button onClick={() => navigate("/")}>Home</button>
      </div>

      {loading && <p className="loading">Loading movies...</p>}

      {!loading && movies.length === 0 && (
        <p className="loading">No movies available.</p>
      )}

      {!loading && movies.length > 0 && (
        <div className="slider-container">

          <button className="arrow left" onClick={scrollLeft}>❮</button>

          <div className="movie-slider" ref={sliderRef}>
            {movies.map((movie) => (
              <div
                className="movie-card"
                key={movie.movieId}
                onClick={() => navigate(`/shows/movie/${movie.movieId}`)}
              >
                <img src={movie.posterUrl} alt={movie.title} />
                <h3>{movie.title}</h3>
                <p>⭐ {movie.rating}</p>
              </div>
            ))}
          </div>

          <button className="arrow right" onClick={scrollRight}>❯</button>

        </div>
      )}
    </div>
  );
}

export default MovieList;


// function MovieList() {
//   const [movies, setMovies] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     API.get("/movies/all")
//       .then((res) => {
//         const moviesWithPoster = res.data.map((movie) => ({
//           ...movie,
//           posterUrl:
//             posterMap[movie.title] ||
//             "https://via.placeholder.com/200x300?text=No+Image",
//         }));

//         setMovies(moviesWithPoster);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div className="movie-list-container">
//       <h1>Available Movies</h1>

//       <div className="movie-grid">
//         {movies.map((movie) => (
//           <MovieCard key={movie.movieId} movie={movie} />
//         ))}
//       </div>

//       <div style={{ padding: "20px" }}>
//         <Link to="/">
//           <button style={{ marginBottom: "20px" }}>⬅ Back to Home</button>
//         </Link>

//         <h2>Movies</h2>

//         {loading && <p>Loading movies...</p>}
//         {!loading && movies.length === 0 && <p>No movies available.</p>}

//         {!loading &&
//           movies.map((movie) => (
//             <div
//               key={movie.movieId}
//               style={{
//                 border: "1px solid #ccc",
//                 padding: "12px",
//                 marginBottom: "12px",
//               }}
//             >
            
//                <img
//       src={movie.posterUrl}
//       alt={movie.title}
//       style={{
//         width: "120px",
//         height: "180px",
//         objectFit: "cover",
//         borderRadius: "8px",
//       }}
//     />
//               <h3>{movie.title}</h3>
//               <p><b>Genre:</b> {movie.genre}</p>
//               <p><b>Language:</b> {movie.language}</p>
//               <p><b>Duration:</b> {movie.duration}</p>
//               <p><b>Rating:</b> ⭐ {movie.rating}</p>

//               {/* <button onClick={() => navigate(`/shows/movie/${movie.movieId}`)}>
//                 View Shows
//               </button> */}
//               <button className="back-btn" onClick={() => navigate("/")}>
//              ← Back to Home
//               </button>
//             </div>
//           ))}
//       </div>
//     </div>
    
//   );
// }

// export default MovieList;
