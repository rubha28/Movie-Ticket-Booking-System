package com.example.MovieTicket.Booking.service;

import com.example.MovieTicket.Booking.entity.BookingSeat;
import com.example.MovieTicket.Booking.entity.Seat;
import com.example.MovieTicket.Booking.entity.Show;
import com.example.MovieTicket.Booking.repository.BookingSeatRepository;
import com.example.MovieTicket.Booking.repository.SeatRepository;
import com.example.MovieTicket.Booking.repository.ShowRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class BookingSeatService {

    @Autowired
    private BookingSeatRepository bookingSeatRepository;

    @Autowired
    private ShowRepository showRepository;

    @Autowired
    private SeatRepository seatRepository;

    @Transactional
    public String bookSeat(Long showId, Long seatId) {

        // 1️⃣ Validate Show
        Show show = showRepository.findById(showId)
                .orElseThrow(() -> new RuntimeException("Show not found"));

        // 2️⃣ Validate Seat
        Seat seat = seatRepository.findById(seatId)
                .orElseThrow(() -> new RuntimeException("Seat not found"));

        // 3️⃣ Check already booked
        boolean alreadyBooked =
                bookingSeatRepository.existsByShow_ShowIdAndSeat_SeatId(showId, seatId);

        if (alreadyBooked) {
            throw new RuntimeException("Seat already booked");
        }

        // 4️⃣ Save BookingSeat
        BookingSeat bookingSeat = new BookingSeat();
        bookingSeat.setShow(show);
        bookingSeat.setSeat(seat);

        bookingSeatRepository.save(bookingSeat);

        return "Seat booked successfully";
    }

    @Transactional
    public String cancelSeat(Long bookingSeatId) {
        bookingSeatRepository.deleteById(bookingSeatId);
        return "Seat booking cancelled";
    }
}
