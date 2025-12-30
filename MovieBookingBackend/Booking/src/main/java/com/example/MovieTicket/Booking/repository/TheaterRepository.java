package com.example.MovieTicket.Booking.repository;

import com.example.MovieTicket.Booking.entity.Theater;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;


@Repository
public interface TheaterRepository extends JpaRepository<Theater, Long> {
}



