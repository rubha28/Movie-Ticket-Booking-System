package com.example.MovieTicket.Booking.repository;

import com.example.MovieTicket.Booking.entity.Movie;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;


@Repository
    public interface MovieRepository extends JpaRepository<Movie, Long> {

    }


