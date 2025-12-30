package com.example.MovieTicket.Booking.controller;

import com.example.MovieTicket.Booking.entity.Theater;
import com.example.MovieTicket.Booking.service.TheaterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

    @RestController
    @RequestMapping("/api/theaters")
    @CrossOrigin(origins = "http://localhost:5173")
    public class TheaterController {

        @Autowired
        private TheaterService theaterService;

        //  Add Theater
        @PostMapping("/add")
        public String addTheater(@RequestBody Theater theater) {
            theaterService.addTheater(theater);
            return "Theater saved into db";

        }

        // Get All Theaters
        @GetMapping("/all")
        public List<Theater> getAllTheaters() {
            return theaterService.getAllTheaters();
        }

        //  Get Theater by ID
        @GetMapping("/{id}")
        public Theater getTheaterById(@PathVariable Long id) {
            return theaterService.getTheaterById(id);
        }

        //  Update Theater
        @PutMapping("/update/{id}")
        public Theater updateTheater(@PathVariable Long id, @RequestBody Theater updatedTheater) {
            return theaterService.updateTheater(id, updatedTheater);
        }

        //  Delete Theater
        @DeleteMapping("/delete/{id}")
        public String deleteTheater(@PathVariable Long id) {
            return theaterService.deleteTheater(id);
        }
    }


