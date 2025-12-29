// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import API from "../api/api";
// import "./TheaterList.css";
// import TheaterCard from "../components/TheaterCard";

// function TheaterList() {
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(true);
//   const [theaters, setTheaters] = useState([]);
  


//   useEffect(() => {
//     API.get("/theaters/all")
//       .then((res) => {
//         setTheaters(res.data);
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.error("Error fetching theaters:", error);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div className="theater-container">
//       <h1 className="page-title">Theaters</h1>

//       <Link to="/">
//         <button style={{ marginBottom: "20px" }}>⬅ Back</button>
//       </Link>
      

//       {loading && <p>Loading theaters...</p>}
//       {!loading && theaters.length === 0 && <p>No theaters available.</p>}

//      <div className="theater-grid">
//   {!loading &&
//     theaters.map((theater) => (
//       <div key={theater.theaterId}>
//         <TheaterCard theater={theater} />

//         <button
//           className="view-btn"
//           onClick={() =>
//             navigate(`/theaters/${theater.theaterId}/shows`)
//           }
//         >
//           View Shows →
//         </button>
//       </div>
//     ))}
// </div>
// </div>
//   );
// }

// export default TheaterList;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"; 
import "./TheaterList.css";


const TheaterList = () => {
  const [theaters, setTheaters] = useState([]);
  const navigate = useNavigate();
  


  useEffect(() => {
    axios
      .get("http://localhost:8080/api/theaters/all")
      .then((res) => {
        setTheaters(res.data);
      })
      .catch((err) => console.error(err));
  }, []);


  return (
    <div className="theater-page">
      <h1 className="page-title">Theaters</h1>
 
      <div className="theater-grid">
        {theaters.map((theater) => (
          <div className="theater-card" key={theater.theaterId}>
            <h2 className="theater-name">{theater.name}</h2>
            <p className="theater-city">{theater.city}</p>
            <p className="theater-address">{theater.address}</p>

            <span className="status-badge">Shows Available</span>

            <button
              className="view-btn"
              onClick={() =>
                navigate(`/theaters/${theater.theaterId}/shows`)
              }
            >
              View Shows
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};



export default TheaterList;
