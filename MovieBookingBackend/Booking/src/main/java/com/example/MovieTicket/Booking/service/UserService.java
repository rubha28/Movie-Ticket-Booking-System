package com.example.MovieTicket.Booking.service;


import com.example.MovieTicket.Booking.entity.User;
import com.example.MovieTicket.Booking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Save/Add user
    public void addUser(User user) {
         userRepository.save(user);}

    // Get all users
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Get user by ID
    public User getUserById(Long id) {
        return userRepository.findById(id).orElse(null);
    }

    // Update user
    public User updateUser(Long id, User updatedUser) {
        User existing = userRepository.findById(id).orElse(null);

        if (existing != null) {
            existing.setName(updatedUser.getName());
            existing.setEmail(updatedUser.getEmail());
            existing.setPassword(updatedUser.getPassword());
            existing.setMobile(updatedUser.getMobile());
            return userRepository.save(existing);
        }
        return null;
    }

    // Delete user
    public String deleteUser(Long id) {
        userRepository.deleteById(id);
        return "User deleted successfully";
    }
}

