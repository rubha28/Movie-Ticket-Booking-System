package com.example.MovieTicket.Booking.service;

import com.example.MovieTicket.Booking.entity.Seat;
import com.example.MovieTicket.Booking.repository.SeatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SeatService {

    @Autowired
    private SeatRepository seatRepository;

    public void addSeat(Seat seat) {
         seatRepository.save(seat);
    }

    public List<Seat> getAllSeats() {
        return seatRepository.findAll();
    }

    public Seat getSeatById(Long id) {
        return seatRepository.findById(id).orElse(null);
    }

    public List<Seat> getSeatsByShow(Long showId) {
        return seatRepository.findByShow_ShowId(showId);
    }

    public Seat updateSeat(Long id, Seat updatedSeat) {
        Seat existing = seatRepository.findById(id).orElse(null);

        if (existing != null) {
            existing.setSeatNumber(updatedSeat.getSeatNumber());
            existing.setSeatType(updatedSeat.getSeatType());
            existing.setScreen(updatedSeat.getScreen());
            return seatRepository.save(existing);
        }
        return null;
    }

    public String deleteSeat(Long id) {
        seatRepository.deleteById(id);
        return "Seat deleted successfully";
    }
}
