// import { useEffect, useState } from "react";
// import axios from "axios";
// import "./AllShows.css";

// const AllShows = () => {
//   const [shows, setShows] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:8080/api/shows/all")
//       .then((res) => setShows(res.data)) //  API returns array
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//    <div className="allshows-page">
//       <h1 className="main-title">All Shows</h1>

//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <div className="shows-container">
//         {shows.map((show) => (
//           <div className="show-card" key={show.showId}>
//             <p><strong>Movie:</strong> {show.movie?.movieName}</p>
//             <p><strong>Theatre:</strong> {show.screen?.theater?.name}</p>
//             <p><strong>Format:</strong> {show.format}</p>
//             <p><strong>Date:</strong> {show.showDate}</p>
//             <p><strong>Time:</strong> {show.showTime}</p>
//             <p className="price">₹{show.price}</p>
//     </div>
//         ))}
//   </div>
// </div>

//   );
// };

// export default AllShows;


import { useEffect, useState } from "react";
import API from "../api/api";
import "./AllShows.css";

function AllShows() {
  const [shows, setShows] = useState([]);
  const [error, setError] = useState(""); // ✅ FIX: define error

  useEffect(() => {
    API.get("/shows/all")
      .then((res) => {
        setShows(res.data);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load shows"); // ✅ FIX
      });
  }, []);

  return (
    <div className="allshows-page">
      <h1 className="main-title">ALL SHOWS</h1>

      {/* ✅ SAFE ERROR RENDER */}
      {error && <p className="error-text">{error}</p>}

      <div className="shows-container">
        {shows.map((show) => (
          <div className="show-card" key={show.showId}>

            <p><strong>Movie:</strong> {show.movie?.title}</p>
            <p><strong>Theatre:</strong> {show.screen?.theater?.name}</p>
            <p><strong>Format:</strong> {show.movie?.format}</p>
            <p><strong>Date:</strong> {show.showDate}</p>
            <p><strong>Time:</strong> {show.showTime}</p>
            <p className="price">₹{show.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AllShows;
