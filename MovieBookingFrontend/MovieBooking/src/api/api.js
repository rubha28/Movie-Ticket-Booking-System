import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api", // ⚠️ CHECK PORT
  TheaterURL: "http://localhost:8080/api",
  ShowURL: "http://localhost:8080/api/",
  ScreenURL: "http://localhost:8080/api",
  SeatURL: "http://localhost:8080/api",
  BookingURL: "http://localhost:8080/api/",
});

export default API;
