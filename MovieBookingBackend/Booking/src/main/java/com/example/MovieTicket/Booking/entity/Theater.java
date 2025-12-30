package com.example.MovieTicket.Booking.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

import java.util.List;


@Entity
@Table(name = "theater")
@Data
public class Theater {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long theaterId;

        private String name;
        private String city;
        private String address;

        @OneToMany(mappedBy = "theater")
        @JsonIgnore
        private List<Screen> screens;


}
