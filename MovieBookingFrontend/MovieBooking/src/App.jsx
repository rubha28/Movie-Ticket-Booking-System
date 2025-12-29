import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import MovieList from "./Pages/MovieList";
import TheaterList from "./Pages/TheaterList";
import ShowList from "./Pages/ShowList";
import ScreenList from "./Pages/ScreenList";
import SeatList from "./Pages/SeatList";
import BookingSeat from "./Pages/BookingList";
import Login from "./Pages/Login";
import TicketPage from "./Pages/TicketPage";
import AllShows from "./Pages/AllShows";
import SeatSelection from "./components/SeatSelection";

function App() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Movies */}
      <Route path="/movies" element={<MovieList />} />

      {/* Theaters */}
      <Route path="/theaters" element={<TheaterList />} />
      <Route
        path="/theaters/:theaterId/shows"
        element={<ShowList />}
      />

      {/* Shows */}
      <Route path="/shows" element={<AllShows />} />
     <Route path="/shows/:screenId" element={<ShowList />} />
     <Route path="/shows/movie/:movieId" element={<ShowList />} />


      {/* Screens */}
      <Route path="/screens" element={<ScreenList />} />

      {/* Seats */}
      <Route path="/seats" element={<SeatList />} />

      {/* Booking */}
      <Route path="/bookings" element={<BookingSeat />} />
      <Route
        path="/ticket/:bookingId"
        element={<TicketPage />}
      />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      
      {/* Seat Selection */}
      <Route path="/seats/:showId" element={<SeatSelection />} />
    </Routes>
  );
}

export default App;
