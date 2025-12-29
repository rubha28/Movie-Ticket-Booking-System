import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";
import "./BookingList.css";
import bookingBg from "../assets/Background-image.png";

function BookingList() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    API.get("/bookings/all")
      .then((res) => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching bookings:", err);
        setLoading(false);
      });
  }, []);

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  return (
    <div
      className="booking-page"
      style={{
        backgroundImage: `url(${bookingBg})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      {/* BACK BUTTON */}
      <button className="back-btn" onClick={() => navigate("/")}>
        ⬅ Back to Home
      </button>

      <h2 className="page-title">🎟 My Bookings</h2>

      {/* LOADING */}
      {loading && <p className="loading">Loading bookings...</p>}

      {/* EMPTY */}
      {!loading && bookings.length === 0 && (
        <p className="empty">No bookings found.</p>
      )}

      {/* BOOKINGS */}
      {!loading &&
        bookings.map((booking) => {
          const status = booking.status?.toUpperCase();
          const payment = booking.paymentStatus?.toUpperCase();

          const isConfirmed = status === "CONFIRMED";
          const isCancelled = status === "CANCELLED";
          const isPaymentSuccess = payment === "SUCCESS";

          return (
            <div key={booking.bookingId} className="booking-card">
              {/* HEADER */}
              <div className="booking-header">
                <h3>{booking.show?.movie?.title || "Movie"}</h3>
                <span
                  className={`status ${
                    isConfirmed ? "confirmed" : "pending"
                  }`}
                >
                  {status || "PENDING"}
                </span>
              </div>

              {/* BODY */}
              <div className="booking-body">
                <p>
                  📅 <b>Booked On:</b>{" "}
                  {formatDate(booking.bookingDate)}
                </p>

                <p>
                  📍 <b>Theater:</b>{" "}
                  {booking.show?.screen?.theater?.name},{" "}
                  {booking.show?.screen?.theater?.city}
                </p>

                <p>
                  🎥 <b>Screen:</b>{" "}
                  {booking.show?.screen?.screenName}
                </p>

                <p>
                  🕒 <b>Show Time:</b>{" "}
                  {formatDate(
                    `${booking.show?.showDate}T${booking.show?.showTime}`
                  )}
                </p>

                <p style={{ fontSize: "12px", color: "gray" }}>
                  status={booking.status} | payment={booking.paymentStatus} |
                  amount={booking.totalAmount}
                </p>
              </div>

              {/* FOOTER */}
              <div className="booking-footer">
                <span className="amount">₹{booking.totalAmount}</span>

                {isCancelled ? (
                  <button className="ticket-btn disabled" disabled>
                    Booking Cancelled
                  </button>
                ) : isConfirmed && isPaymentSuccess ? (
                  <Link to={`/ticket/${booking.bookingId}`}>
                    <button className="ticket-btn">View Ticket</button>
                  </Link>
                ) : (
                  <button className="ticket-btn disabled" disabled>
                    Payment Pending
                  </button>
                )}
              </div>
            </div>
          );
        })}
    </div>
  );
}

export default BookingList;
