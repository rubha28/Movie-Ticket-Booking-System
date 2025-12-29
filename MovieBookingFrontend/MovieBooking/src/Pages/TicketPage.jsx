import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";
import QRCode from "react-qr-code";
import "./TicketPage.css";

function TicketPage() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    API.get(`/bookings/${bookingId}`)
      .then((res) => setBooking(res.data))
      .catch((err) => console.error(err));
  }, [bookingId]);

  if (!booking) return <p>Loading ticket...</p>;

  /* ✅ MOVIE TITLE */
  const movieTitle = booking?.show?.movie?.title?.trim() ;

  /* ✅ POSTER MAP */
  const posterMap = {
    "Vikram": "/posters/Vikram-image.png",
    "KGF Chapter 2": "/posters/KGF-image.png",
    "The Dark Knight": "/posters/darkKnight-image.png",
    "Leo": "/posters/Leo-image.png",
    "Inception": "/posters/inception-image.png",
    "Good Night": "/posters/GoodNight-image.png",
    "Kantara": "/posters/Kantara-image.png",
    "96": "/posters/96-image.png",
    "Por Thozhil": "/posters/PorThozhil-image.png",
    "Shutter Island": "/posters/Shutter-island.png",
  };

  /* ✅ POSTER */
  const poster = posterMap[movieTitle];

  return (
    <div className="ticket-wrapper">
      <div className="ticket-card">

        {/* HEADER */}
        <div className="ticket-header">
          {poster && (
            <img
              src={poster}
              alt={movieTitle}
              className="movie-poster"
            />
          )}

          <div className="movie-info">
            <h2>{movieTitle}</h2>
            <p>{booking.show.movie.language}, 2D</p>
            <p>
              {new Date(
                `${booking.show.showDate}T${booking.show.showTime}`
              ).toLocaleString()}
            </p>
            <p>{booking.show.screen.theater.name}</p>
          </div>
        </div>

        {/* QR SECTION */}
        <div className="ticket-middle">
          <QRCode value={`BOOKING-${booking.bookingId}`} size={100} />

          <div className="seat-info">
            <p><b>Screen:</b> {booking.show.screen.screenName}</p>
            <p><b>Booking ID:</b> {booking.bookingId}</p>
            <p><b>Status:</b> {booking.status}</p>
          </div>
        </div>

        {/* FOOTER */}
        <div className="ticket-footer">
          <div className="amount">
            <span>Total Amount</span>
            <b>₹{booking.totalAmount}</b>
          </div>

          <button className="venue-btn"> Find Venue </button>
        </div>

      </div>
    </div>
  );
}

export default TicketPage;





// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import API from "../api/api";
// import QRCode from "react-qr-code";
// import "./TicketPage.css";


//  const posterMap = {
//   "Vikram": "/vikram-image.png",
//   "KGF Chapter 2": "/kgf-image.png",
//   "The Dark Knight": "/darkKnight-image.png",
//   "Leo": "/Leo-image.png",
//    "Inception": "/inception-image.png",
//    "Good Night": "/GoodNight-image.png",
//    "Kantara": "/Kantara-image.png",
//    "96": "/96-image.png",

//   };




// function TicketPage() {
//   const { bookingId } = useParams();
//   const [booking, setBooking] = useState(null);

//    useEffect(() => {
//     API.get(`/bookings/${bookingId}`)
//       .then((res) => setBooking(res.data))
//       .catch((err) => console.error(err));
//   }, [bookingId]);

//   // useEffect(() => {
//   //   API.get(`/bookings/${bookingId}`)
//   //     .then(res => setBooking(res.data))
//   //     .catch(err => console.error("Ticket error:", err));
//   // }, [bookingId]);

//   if (!booking) return <p>Loading ticket...</p>;

//    const title = booking?.show?.movie?.title?.trim();

//   const showDateTime = new Date(
//     `${booking.show.showDate}T${booking.show.showTime}`
//   ).toLocaleString();

//   const qrValue = JSON.stringify({
//     bookingId: booking.bookingId,
//     movie: booking.show.movie.title,
//     showTime: showDateTime,
//     screen: booking.show.screen.screenName,
//     amount: booking.totalAmount
//   });

 

//   return (
//     <div className="ticket-wrapper">
//       <div className="ticket-card">

//         {/* HEADER */}
//         <div className="ticket-header">
//           <img
//                src={
//                posterMap[booking?.show?.movie?.title] ||
//                  "/default-movie.png"
//                       }
//                  alt={booking?.show?.movie?.title || "movie"}
//                     className="movie-poster"
//           />


//           <div className="movie-info">
//             <h2>{booking.show.movie.title}</h2>
//             <p>{booking.show.movie.language}, 2D</p>
//             <p>{showDateTime}</p>
//             <p>{booking.show.screen.theater.name}</p>
//           </div>
//         </div>

//         {/* QR SECTION */}
//         <div className="ticket-middle">
//           <QRCode value={qrValue} size={110} />

//           <div className="seat-info">
//             <p><b>Screen:</b> {booking.show.screen.screenName}</p>
//             <p><b>Booking ID:</b> {booking.bookingId}</p>
//             <p><b>Status:</b> {booking.status}</p>
//           </div>
//         </div>

//         {/* FOOTER */}
//         <div className="ticket-footer">
//           <div className="amount">
//             <span>Total Amount</span>
//             <b>₹{booking.totalAmount}</b>
//           </div>

//           <button className="venue-btn"> Find Venue</button>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default TicketPage;
