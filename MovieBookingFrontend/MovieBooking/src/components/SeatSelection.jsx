import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./SeatSelection.css";

const SeatSelection = () => {
  const { showId } = useParams();
  const navigate = useNavigate();

  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/seats/show/${showId}`)
      .then((res) => setSeats(res.data))
      .catch((err) => console.error(err));
  }, [showId]);

  const toggleSeat = (seat) => {
    if (seat.booked) return;

    setSelectedSeats((prev) =>
      prev.includes(seat.seatId)
        ? prev.filter((id) => id !== seat.seatId)
        : [...prev, seat.seatId]
    );
  };

  const handleConfirm = () => {
    navigate(`/confirm/${showId}`, {
      state: { selectedSeats }
    });
  };

  return (
    <div className="seat-page">
      <h2>Select Your Seats</h2>

      <div className="screen">SCREEN</div>

      <div className="seat-grid">
        {seats.map((seat) => (
          <div
            key={seat.seatId}
            className={`seat 
              ${seat.booked ? "booked" : ""}
              ${selectedSeats.includes(seat.seatId) ? "selected" : ""}
            `}
            onClick={() => toggleSeat(seat)}
          >
            {seat.seatNumber}
          </div>
        ))}
      </div>

      <button
        className="confirm-btn"
        disabled={selectedSeats.length === 0}
        onClick={handleConfirm}
      >
        Confirm Seats ({selectedSeats.length})
      </button>
    </div>
  );
};

export default SeatSelection;
