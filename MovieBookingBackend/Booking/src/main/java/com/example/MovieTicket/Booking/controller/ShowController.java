package com.example.MovieTicket.Booking.controller;

import com.example.MovieTicket.Booking.entity.Show;
import com.example.MovieTicket.Booking.service.ShowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shows")
@CrossOrigin(origins = "http://localhost:5173")
public class ShowController {

    @Autowired
    private ShowService showService;

    //  Create Show
    @PostMapping("/add")
    public String addShow(@RequestBody Show show) {
        showService.addShow(show);
        return "Show saved into db";
    }

    //  Get All Shows
    @GetMapping("/all")
    public List<Show> getAllShows() {
        return showService.getAllShows();
    }
    // Get shows by Movies
    @GetMapping("/movie/{movieId}")
    public List<Show> getShowsByMovie(@PathVariable Long movieId) {
        return showService.getShowsByMovieId(movieId);
    }

    //  Get Shows by Theater
    @GetMapping("/theater/{theaterId}")
    public List<Show> getShowsByTheater(@PathVariable Long theaterId) {
        return showService.getShowsByTheater(theaterId);
    }

    //  Get Shows by Screen (IMPORTANT FIX)
    @GetMapping("/by-screen/{screenId}")
    public List<Show> getShowsByScreen(@PathVariable Long screenId) {
        return showService.getShowsByScreen(screenId);
    }

    //  Get Show by ID
    @GetMapping("/{id}")
    public Show getShowById(@PathVariable Long id) {
        return showService.getShowById(id);
    }

    //  Update Show
    @PutMapping("/update/{id}")
    public Show updateShow(
            @PathVariable Long id,
            @RequestBody Show showDetails) {
        return showService.updateShow(id, showDetails);
    }

    //  Delete Show
    @DeleteMapping("/delete/{id}")
    public String deleteShow(@PathVariable Long id) {
        return showService.deleteShow(id);
    }
}
