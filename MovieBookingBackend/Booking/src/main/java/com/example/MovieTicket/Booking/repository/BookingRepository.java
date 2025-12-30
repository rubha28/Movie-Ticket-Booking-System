package com.example.MovieTicket.Booking.repository;


import com.example.MovieTicket.Booking.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

    @Repository
    public interface BookingRepository extends JpaRepository<Booking, Long> {

    }


