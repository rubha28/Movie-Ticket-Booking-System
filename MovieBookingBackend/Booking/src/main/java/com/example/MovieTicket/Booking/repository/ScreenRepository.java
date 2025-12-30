package com.example.MovieTicket.Booking.repository;

import com.example.MovieTicket.Booking.entity.Screen;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;


@Repository
public interface ScreenRepository extends JpaRepository<Screen, Long> {
}



