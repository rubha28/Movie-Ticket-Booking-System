package com.example.MovieTicket.Booking.controller;

import com.example.MovieTicket.Booking.dto.BookingRequest;
import com.example.MovieTicket.Booking.entity.Booking;
import com.example.MovieTicket.Booking.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    // ✅ CREATE BOOKING (Book seats for a show)

    @PostMapping("/create")
    public ResponseEntity<Booking> createBooking(
            @RequestBody BookingRequest request) {

        Booking booking = bookingService.createBooking(
                request.getUserId(),
                request.getShowId(),
                request.getSeatIds()
        );

        return ResponseEntity.ok(booking);
    }

    // ✅ GET ALL BOOKINGS
        @GetMapping("/all")
        public ResponseEntity<List<Booking>> getAllBookings () {
            return ResponseEntity.ok(bookingService.getAllBookings());
        }

        // ✅ GET BOOKING BY ID
        @GetMapping("/{id}")
        public ResponseEntity<Booking> getBookingById (@PathVariable Long id){
            return bookingService.getBookingById(id)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }

        // ✅ CANCEL BOOKING
        @DeleteMapping("/{id}")
        public ResponseEntity<String> cancelBooking (@PathVariable Long id){
            bookingService.cancelBooking(id);
            return ResponseEntity.ok("Booking cancelled successfully");
        }

    }