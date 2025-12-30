package com.example.MovieTicket.Booking.controller;

import com.example.MovieTicket.Booking.entity.Seat;
import com.example.MovieTicket.Booking.service.SeatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/seats")
public class SeatController {

    @Autowired
    private SeatService seatService;

    //  Add / Create Seat
    @PostMapping("/add")
    public String addSeat(@RequestBody Seat seat) {
        seatService.addSeat(seat);
        return "Seat saved into db";
    }

    //  Get all seats
    @GetMapping("/all")
    public List<Seat> getAllSeats() {
        return seatService.getAllSeats();
    }

    //  Get seat by ID
    @GetMapping("/{id}")
    public Seat getSeatById(@PathVariable Long id) {
        return seatService.getSeatById(id);
    }

    //  Get seats by show
    @GetMapping("/show/{showId}")
    public List<Seat> getSeatsByShow(@PathVariable Long showId) {
        return seatService.getSeatsByShow(showId);
    }


    //  Update seat (book / release)
    @PutMapping("/update/{id}")
    public Seat updateSeat(
            @PathVariable Long id,
            @RequestBody Seat seatDetails
    ) {
        return seatService.updateSeat(id, seatDetails);
    }

    //  Delete seat
    @DeleteMapping("/delete/{id}")
    public String deleteSeat(@PathVariable Long id) {
        return seatService.deleteSeat(id);
    }
}


