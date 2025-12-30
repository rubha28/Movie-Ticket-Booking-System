package com.example.MovieTicket.Booking.controller;


import com.example.MovieTicket.Booking.entity.User;
import com.example.MovieTicket.Booking.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

    @RestController
    @RequestMapping("/api/users")
    @CrossOrigin(origins = "http://localhost:5173")
    public class UserController {

        @Autowired
        private UserService userService;

        // Create User
        @PostMapping("/add")
        public String addUser(@RequestBody User user) {
            userService.addUser(user);
            return "User saved into db";
        }

        //  Get All Users
        @GetMapping("/all")
        public List<User> getAllUsers() {
            return userService.getAllUsers();
        }

        //  Get User by ID
        @GetMapping("/{id}")
        public User getUserById(@PathVariable Long id) {
            return userService.getUserById(id);
        }

        //  Update User
        @PutMapping("/update/{id}")
        public User updateUser(@PathVariable Long id, @RequestBody User userDetails) {
            return userService.updateUser(id, userDetails);
        }

        // Delete User
        @DeleteMapping("/delete/{id}")
        public String deleteUser(@PathVariable Long id) {
            return userService.deleteUser(id);
        }
    }


