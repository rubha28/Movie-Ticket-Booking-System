package com.example.MovieTicket.Booking.repository;

import com.example.MovieTicket.Booking.entity.User;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;


@Repository
public interface UserRepository extends JpaRepository<User, Long> {
}


