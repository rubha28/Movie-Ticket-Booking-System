package com.example.MovieTicket.Booking.service;

import com.example.MovieTicket.Booking.entity.Screen;
import com.example.MovieTicket.Booking.repository.ScreenRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ScreenService {

    @Autowired
    private ScreenRepository screenRepository;

    public void addScreen(Screen screen) {
         screenRepository.save(screen);
    }

    public List<Screen> getAllScreens() {
        return screenRepository.findAll();
    }

    public Screen getScreenById(Long id) {
        return screenRepository.findById(id).orElse(null);
    }

    public Screen updateScreen(Long id, Screen updatedScreen) {
        Screen existing = screenRepository.findById(id).orElse(null);

        if (existing != null) {
            existing.setScreenName(updatedScreen.getScreenName());
            existing.setTotalSeats(updatedScreen.getTotalSeats());
            existing.setTheater(updatedScreen.getTheater());
            return screenRepository.save(existing);
        }
        return null;
    }

    public String deleteScreen(Long id) {
        screenRepository.deleteById(id);
        return "Screen deleted successfully";
    }
}
