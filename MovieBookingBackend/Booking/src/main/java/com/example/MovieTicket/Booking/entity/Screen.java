package com.example.MovieTicket.Booking.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Entity
@Table(name = "screen")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Screen {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long screenId;

        private String screenName;
        private Integer totalSeats;

        @ManyToOne
        @JoinColumn(name = "theater_id")
        private Theater theater;

        @OneToMany(mappedBy = "screen")
        @JsonIgnore
        private List<Show> shows;

        @OneToMany(mappedBy = "screen")
        @JsonIgnore
        private List<Seat> seats;


}
