package com.example.MovieTicket.Booking.service;

import com.example.MovieTicket.Booking.entity.Movie;
import com.example.MovieTicket.Booking.repository.MovieRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

     @Service
public class MovieService {


        @Autowired
        private MovieRepository movieRepository;

        // Save/Add movies
        public void addMovies(Movie movie) {
            movieRepository.save(movie);
        }

        // Get all movies
        public List<Movie> getAllMovies() {
            return movieRepository.findAll();
        }

        // Get movies by ID
        public Movie getMoviesById(Long id) {
            return movieRepository.findById(id).orElse(null);
        }

        // Update movies
        public Movie updateMovies(Long id, Movie updatedMovie) {
            Movie existing = movieRepository.findById(id).orElse(null);

            if (existing != null) {
                existing.setMovieId(updatedMovie.getMovieId());
                existing.setTitle(updatedMovie.getTitle());
                existing.setGenre(updatedMovie.getGenre());
                existing.setLanguage(updatedMovie.getLanguage());
                existing.setDuration(updatedMovie.getDuration());
                existing.setRating(updatedMovie.getRating());
                return movieRepository.save(existing);
            }
            return null;
        }

        // Delete user
        public String deleteMovies(Long id) {
            movieRepository.deleteById(id);
            return "User deleted successfully";
        }
}
