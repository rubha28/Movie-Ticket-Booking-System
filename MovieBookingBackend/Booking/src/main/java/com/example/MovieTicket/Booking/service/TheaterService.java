package com.example.MovieTicket.Booking.service;

import com.example.MovieTicket.Booking.entity.Theater;
import com.example.MovieTicket.Booking.repository.TheaterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

    @Service
    public class TheaterService {

        @Autowired
        private TheaterRepository theaterRepository;

        // Save theater
        public void addTheater(Theater theater) {
             theaterRepository.save(theater);
        }

        // Get all theaters
        public List<Theater> getAllTheaters() {
            return theaterRepository.findAll();
        }

        // Get theater by ID
        public Theater getTheaterById(Long id) {
            return theaterRepository.findById(id).orElse(null);
        }

        // Update theater
        public Theater updateTheater(Long id, Theater updated) {
            Theater existing = theaterRepository.findById(id).orElse(null);

            if (existing != null) {
                existing.setName(updated.getName());
                existing.setCity(updated.getCity());
                existing.setAddress(updated.getAddress());
                return theaterRepository.save(existing);
            }
            return null;
        }

        // Delete theater
        public String deleteTheater(Long id) {
            theaterRepository.deleteById(id);
            return "Theater deleted successfully";
        }
    }


