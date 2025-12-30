package com.example.MovieTicket.Booking.repository;

import com.example.MovieTicket.Booking.entity.BookingSeat;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


@Repository
public interface BookingSeatRepository extends JpaRepository<BookingSeat, Long> {
    boolean existsByShow_ShowIdAndSeat_SeatId(Long showId, Long seatId);
}


