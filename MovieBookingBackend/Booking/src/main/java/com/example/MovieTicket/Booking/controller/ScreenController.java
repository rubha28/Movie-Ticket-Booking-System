package com.example.MovieTicket.Booking.controller;

import com.example.MovieTicket.Booking.entity.Screen;
import com.example.MovieTicket.Booking.service.ScreenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/screens")
@CrossOrigin(origins = "http://localhost:5173")
public class ScreenController {

    @Autowired
    private ScreenService screenService;

    //  Add / Create Screen
    @PostMapping("/add")
    public String addScreen(@RequestBody Screen screen) {
        screenService.addScreen(screen);
        return "Screen saved into db";
    }

    //  Get all screens
    @GetMapping("/all")
    public List<Screen> getAllScreens() {
        return screenService.getAllScreens();
    }

    //  Get screen by ID
    @GetMapping("/{id}")
    public Screen getScreenById(@PathVariable Long id) {
        return screenService.getScreenById(id);
    }

    //  Update screen
    @PutMapping("/update/{id}")
    public Screen updateScreen(
            @PathVariable Long id,
            @RequestBody Screen screenDetails
    ) {
        return screenService.updateScreen(id, screenDetails);
    }

    //  Delete screen
    @DeleteMapping("/delete/{id}")
    public String deleteScreen(@PathVariable Long id) {
        return screenService.deleteScreen(id);
    }
}



