package com.example.MovieTicket.Booking.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

import java.util.List;


@Entity
@Table(name = "movie")
@Data
public class Movie {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long movieId;

        private String title;
        private String genre;
        private String language;
        private String duration;
        private String rating;
        private String format;

        @OneToMany(mappedBy = "movie")
        @JsonIgnore
        private List<Show> shows;
}


