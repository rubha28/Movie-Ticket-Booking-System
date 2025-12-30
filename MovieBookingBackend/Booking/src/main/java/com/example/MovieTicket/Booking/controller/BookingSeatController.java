package com.example.MovieTicket.Booking.controller;

import com.example.MovieTicket.Booking.service.BookingSeatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookingSeat")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingSeatController {

    @Autowired
    private BookingSeatService bookingSeatService;

    // Book seat by SHOW + SEAT
    @PostMapping("/book/{showId}/{seatId}")
    public ResponseEntity<String> bookSeat(
            @PathVariable Long showId,
            @PathVariable Long seatId) {

        try {
            String message = bookingSeatService.bookSeat(showId, seatId);
            return ResponseEntity.ok(message);
        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    // Cancel booked seat
    @DeleteMapping("/cancel/{bookingSeatId}")
    public ResponseEntity<String> cancelSeat(
            @PathVariable Long bookingSeatId) {

        try {
            String message = bookingSeatService.cancelSeat(bookingSeatId);
            return ResponseEntity.ok(message);
        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }
}
