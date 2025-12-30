package com.example.MovieTicket.Booking.controller;

import com.example.MovieTicket.Booking.entity.Movie;
import com.example.MovieTicket.Booking.service.MovieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

    @RestController
    @RequestMapping("/api/movies")
    @CrossOrigin(origins = "http://localhost:5173")
    public class MovieController {

        @Autowired
        private MovieService movieService;

        // Create Movies
        @PostMapping("/add")
        public String addMovies(@RequestBody Movie movie) {
            movieService.addMovies(movie);
            return "Movies saved into db";
        }

        //  Get All Movies
        @GetMapping("/all")
        public List<Movie> getAllMovies() {
            return movieService.getAllMovies();
        }

        //  Get Movies by ID
        @GetMapping("/{id}")
        public Movie getMoviesById(@PathVariable Long id) {
            return movieService.getMoviesById(id);
        }

        //  Update Movies
        @PutMapping("/update/{id}")
        public Movie updateMovies(@PathVariable Long id, @RequestBody Movie movieDetails) {
            return movieService.updateMovies(id, movieDetails);
        }

        // Delete Movies
        @DeleteMapping("/delete/{id}")
        public String deleteMovies(@PathVariable Long id) {
            return movieService.deleteMovies(id);
        }
    }




