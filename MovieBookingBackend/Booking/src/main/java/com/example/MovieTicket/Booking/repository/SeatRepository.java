package com.example.MovieTicket.Booking.repository;

import com.example.MovieTicket.Booking.entity.Seat;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


@Repository
public interface SeatRepository extends JpaRepository<Seat, Long> {
    List<Seat> findByShow_ShowId(Long showId);
}



