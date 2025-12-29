import { useState } from "react";
import "./SeatList.css";

const seatSections = [
  {
    title: "₹230 SUPERSTAR +3D Glass Rent",
    rows: ["A", "B", "C", "D", "E"],
    seatsPerSide: 9,
  },
  {
    title: "₹190 PLATINUM +3D Glass Rent",
    rows: ["F", "G", "H"],
    seatsPerSide: 8,
  },
  {
    title: "₹60 GOLDSTAR +3D Glass Rent",
    rows: ["I", "J"],
    seatsPerSide: 8,
  },
];

const bookedSeats = ["A1","A2","B4","B5","C10","F3","F4","H8","I1","J6"];

export default function SeatList() {
  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seatId) => {
    if (bookedSeats.includes(seatId)) return;

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : [...prev, seatId]
    );
  };

  return (
    <div className="seat-page">
      <h2>🎬 Select Your Seats</h2>

      <div className="seat-wrapper">
        {seatSections.map((section) => (
          <div key={section.title} className="seat-section">
            <p className="price-title">{section.title}</p>

            {section.rows.map((row) => (
              <div key={row} className="seat-row">
                <span className="row-label">{row}</span>

                {/* LEFT SIDE */}
                <div className="seat-block">
                  {Array.from({ length: section.seatsPerSide }).map((_, i) => {
                    const seatId = `${row}${i + 1}`;
                    const isSelected = selectedSeats.includes(seatId);
                    const isBooked = bookedSeats.includes(seatId);

                    return (
                      <button
                        key={seatId}
                        disabled={isBooked}
                        className={`seat ${
                          isBooked ? "sold" : isSelected ? "selected" : "available"
                        }`}
                        onClick={() => toggleSeat(seatId)}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="aisle"></div>

                {/* RIGHT SIDE */}
                <div className="seat-block">
                  {Array.from({ length: section.seatsPerSide }).map((_, i) => {
                    const seatId = `${row}${i + section.seatsPerSide + 1}`;
                    const isSelected = selectedSeats.includes(seatId);
                    const isBooked = bookedSeats.includes(seatId);

                    return (
                      <button
                        key={seatId}
                        disabled={isBooked}
                        className={`seat ${
                          isBooked ? "sold" : isSelected ? "selected" : "available"
                        }`}
                        onClick={() => toggleSeat(seatId)}
                      >
                        {i + section.seatsPerSide + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="screen-wrapper">
        <div className="screen-shape"></div>
        <p className="screen-text">All eyes this way please</p>
      </div>

      {/* ✅ LEGEND */}
      <div className="legend">
        <div><span className="seat-box available"></span> Available</div>
        <div><span className="seat-box selected"></span> Selected</div>
        <div><span className="seat-box sold"></span> Sold</div>
      </div>
    </div>
  );
}



// import { useState } from "react";
// import "./SeatList.css";

// const seatSections = [
//   {
//     title: "₹230 SUPERSTAR +3D Glass Rent",
//     rows: ["A", "B", "C", "D", "E"],
//     seatsPerSide: 9,
//   },
//   {
//     title: "₹190 PLATINUM +3D Glass Rent",
//     rows: ["F", "G", "H"],
//     seatsPerSide: 8,
//   },
//   {
//     title: "₹60 GOLDSTAR +3D Glass Rent",
//     rows: ["I", "J"],
//     seatsPerSide: 8,
//   },
// ];

// //  Already booked seats
// const bookedSeats = [
//   "A1",
//   "A2",
//   "B4",
//   "B5",
//   "C10",
//   "F3",
//   "F4",
//   "H8",
//   "I1",
//   "J6",
// ];

// export default function SeatList() {
//   const [selectedSeats, setSelectedSeats] = useState([]);

//   const toggleSeat = (seatId) => {
//     if (bookedSeats.includes(seatId)) return;

//     setSelectedSeats((prev) =>
//       prev.includes(seatId)
//         ? prev.filter((s) => s !== seatId)
//         : [...prev, seatId]
//     );
//   };

//   return (
//     <div className="seat-page">
//       <h2>🎬 Select Your Seats</h2>

//       {/* <div className="screen">SCREEN THIS WAY</div> */}

//       <div className="seat-wrapper">
//         {seatSections.map((section) => (
//           <div key={section.title} className="seat-section">
//             <p className="price-title">{section.title}</p>
//              <div className="screen-shape"></div>
//              <p className="screen-text">All eyes this way please</p>

//             {section.rows.map((row) => (
//               <div key={row} className="seat-row">
//                 <span className="row-label">{row}</span>

//                 {/* Left block */}
//                 <div className="seat-block">
//                   {Array.from({ length: section.seatsPerSide }).map((_, i) => {
//                     const seatId = `${row}${i + 1}`;
//                     const isSelected = selectedSeats.includes(seatId);
//                     const isBooked = bookedSeats.includes(seatId);
//                     return (
//                       <button
//                         key={seatId}
//                         disabled={isBooked}
//                         className={`seat ${
//                           isBooked
//                             ? "sold"
//                             : isSelected
//                             ? "selected"
//                             : "available"
//                         }`}
//                         // key={seatId}
//                         // className={`seat ${
//                         //   isSelected ? "selected" : "available"
//                         // }`}
//                         onClick={() => toggleSeat(seatId)}
//                       >
//                         {i + 1}
//                       </button>
//                     );
//                   })}
//                 </div>

//                 {/* Gap (aisle) */}
//                 <div className="aisle"></div>

//                 {/* Right block */}
//                 <div className="seat-block">
//                   {Array.from({ length: section.seatsPerSide }).map((_, i) => {
//                     const seatId = `${row}${i + section.seatsPerSide + 1}`;
//                     const isSelected = selectedSeats.includes(seatId);
//                       const isBooked = bookedSeats.includes(seatId);
//                     return (
//                       <button
//                         key={seatId}
//                         disabled={isBooked}
//                         className={`seat ${
//                           isBooked
//                             ? "sold"
//                             : isSelected
//                             ? "selected"
//                             : "available"
//                         }`}
//                         // key={seatId}
//                         // className={`seat ${
//                         //   isSelected ? "selected" : "available"
//                         // }`}
//                         onClick={() => toggleSeat(seatId)}
//                       >
//                         {i + section.seatsPerSide + 1}
//                       </button>
//                     );
//                   })}
//                 </div>
//               </div>
//             ))}
//           </div>
//         ))}
//       </div>
//       {/* Legend */}
//       <div className="legend">
//         <div className="screen">SCREEN THIS WAY

//         <Legend color="#e5e7eb" label="Available" />
//         <Legend color="#22c55e" label="Selected" />
//         <Legend color="#9ca3af" label="Sold" />

//         <div><span className="seat-box bestseller"></span> Bestseller</div>
//         <div><span className="seat-box available"></span> Available</div>
//         <div><span className="seat-box selected"></span> Selected</div>
//         <div><span className="seat-box sold"></span> Sold</div>
//         </div>
//       </div>
//     </div>
    
//   );
// }

// function Legend({ color, label }) {
//   return (
//     <div className="legend-item">
//       <span className="legend-box" style={{ backgroundColor: color }}></span>
//       {label}
//     </div>
//   );
// }

// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import "./SeatList.css";

// // const seatsData = [
// //   { id: "A1", booked: true, type: "VIP" },
// //   { id: "A2", booked: false, type: "VIP" },
// //   { id: "A3", booked: false, type: "VIP" },
// //   { id: "B1", booked: true, type: "REGULAR" },
// //   { id: "B2", booked: false, type: "REGULAR" },
// //   { id: "B3", booked: false, type: "REGULAR" },
// //   { id: "C1", booked: false, type: "BALCONY" },
// //   { id: "C2", booked: false, type: "BALCONY" },
// //   { id: "D1", booked: true, type: "BALCONY" },
// //   { id: "D2", booked: false, type: "BALCONY" },
// //   { id: "E1", booked: false, type: "REGULAR" },
// //   { id: "E2", booked: false, type: "REGULAR" },
// // ];

// // const seatTypeColors = {
// //   VIP: "#b22222", // Firebrick red
// //   REGULAR: "#2e8b57", // Sea green
// //   BALCONY: "#6f42c1", // Purple
// // };

// // export default function SeatList() {
// //   const [selectedSeats, setSelectedSeats] = useState([]);
// //   const navigate = useNavigate();

// //   const toggleSeat = (id) => {
// //     if (selectedSeats.includes(id)) {
// //       setSelectedSeats(selectedSeats.filter((seat) => seat !== id));
// //     } else {
// //       setSelectedSeats([...selectedSeats, id]);
// //     }
// //   };

// //   return (
// //     <div style={{ padding: "20px", textAlign: "center" }}>
// //       <button
// //         onClick={() => navigate("/")}
// //         style={{
// //           marginBottom: "20px",
// //           padding: "10px 15px",
// //           cursor: "pointer",
// //           borderRadius: "5px",
// //           border: "1px solid #333",
// //           backgroundColor: "#fff",
// //         }}
// //       >
// //         ← Back to Home
// //       </button>

// //       <h2>Seat List</h2>

// //       <div
// //         style={{
// //           display: "flex",
// //           flexWrap: "wrap",
// //           justifyContent: "center",
// //           gap: "10px",
// //           marginTop: "20px",
// //           maxWidth: "400px",
// //           marginLeft: "auto",
// //           marginRight: "auto",
// //         }}
// //       >
// //         {seatsData.map(({ id, booked, type }) => {
// //           const isSelected = selectedSeats.includes(id);
// //           return (
// //             <button
// //               key={id}
// //               onClick={() => !booked && toggleSeat(id)}
// //               disabled={booked}
// //               style={{
// //                 minWidth: "50px",
// //                 minHeight: "50px",
// //                 borderRadius: "8px",
// //                 border: "none",
// //                 backgroundColor: booked
// //                   ? "#f8d7da" // red for booked
// //                   : isSelected
// //                   ? "#0d6efd" // blue for selected
// //                   : seatTypeColors[type] || "#d1e7dd", // seat type color or default
// //                 color: booked ? "#721c24" : isSelected ? "#fff" : "#0f5132",
// //                 cursor: booked ? "not-allowed" : "pointer",
// //                 fontWeight: "bold",
// //                 fontSize: "16px",
// //                 transition: "transform 0.2s",
// //                 userSelect: "none",
// //               }}
// //               onMouseEnter={(e) => {
// //                 if (!booked && !isSelected) e.currentTarget.style.transform = "scale(1.1)";
// //               }}
// //               onMouseLeave={(e) => {
// //                 e.currentTarget.style.transform = "scale(1)";
// //               }}
// //             >
// //               {id}
// //             </button>
// //           );
// //         })}
// //       </div>

// //       {/* Status Legend */}
// //       <div
// //         style={{
// //           marginTop: "30px",
// //           display: "flex",
// //           justifyContent: "center",
// //           gap: "20px",
// //           flexWrap: "wrap",
// //         }}
// //       >
// //         <LegendBox color="#d1e7dd" label="Available" textColor="#0f5132" />
// //         <LegendBox color="#f8d7da" label="Booked" textColor="#721c24" />
// //         <LegendBox color="#0d6efd" label="Selected" textColor="#fff" />
// //       </div>

// //       {/* Seat Type Legend */}
// //       <div
// //         style={{
// //           marginTop: "15px",
// //           display: "flex",
// //           justifyContent: "center",
// //           gap: "20px",
// //           flexWrap: "wrap",
// //         }}
// //       >
// //         {Object.entries(seatTypeColors).map(([type, color]) => (
// //           <LegendBox key={type} color={color} label={type} textColor="#fff" />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// // function LegendBox({ color, label, textColor }) {
// //   return (
// //     <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
// //       <div
// //         style={{
// //           width: "25px",
// //           height: "25px",
// //           backgroundColor: color,
// //           borderRadius: "5px",
// //           border: "1px solid #aaa",
// //         }}
// //       />
// //       <span style={{ color: textColor, fontWeight: "600" }}>{label}</span>
// //     </div>
// //   );
// // }
