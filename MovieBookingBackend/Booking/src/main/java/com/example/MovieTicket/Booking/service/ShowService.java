package com.example.MovieTicket.Booking.service;


import com.example.MovieTicket.Booking.entity.Movie;
import com.example.MovieTicket.Booking.entity.Screen;
import com.example.MovieTicket.Booking.entity.Seat;
import com.example.MovieTicket.Booking.entity.Show;
import com.example.MovieTicket.Booking.repository.MovieRepository;
import com.example.MovieTicket.Booking.repository.ScreenRepository;
import com.example.MovieTicket.Booking.repository.SeatRepository;
import com.example.MovieTicket.Booking.repository.ShowRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ShowService {

    @Autowired
    private ShowRepository showRepository;


    @Autowired
    private SeatRepository seatRepository;

//    public void addShow(Show show) {
//        showRepository.save(show);
//    }

    public void addShow(Show show) {
        Show savedShow = showRepository.save(show);



        List<Seat> seats = new ArrayList<>();

        for (char row = 'A'; row <= 'J'; row++) {
            for (int i = 1; i <= 8; i++) {
                Seat seat = new Seat();
                seat.setSeatNumber(row + String.valueOf(i));
                seat.setBooked(false);
                seat.setShow(savedShow);
                seats.add(seat);
            }
        }

        seatRepository.saveAll(seats);
    }


    public List<Show> getAllShows() {
        return showRepository.findAll();
    }

    public List<Show> getShowsByMovieId(Long movieId) {
        return showRepository.findByMovie_MovieId(movieId);
    }


    public List<Show> getShowsByTheater(Long theaterId) {
        return showRepository.findByTheater_TheaterId(theaterId);
    }

    public List<Show> getShowsByScreen(Long screenId) {
        return showRepository.findByScreen_ScreenId(screenId);
    }

    public Show getShowById(Long id) {
        return showRepository.findById(id).orElse(null);
    }

    public Show updateShow(Long id, Show showDetails) {
        Show show = showRepository.findById(id).orElseThrow();
        show.setShowDate(showDetails.getShowDate());
        show.setShowTime(showDetails.getShowTime());
        show.setPrice(showDetails.getPrice());
        return showRepository.save(show);
    }

    public String deleteShow(Long id) {
        showRepository.deleteById(id);
        return "Show deleted successfully";
    }
}
