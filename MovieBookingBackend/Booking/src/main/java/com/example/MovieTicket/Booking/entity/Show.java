package com.example.MovieTicket.Booking.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "shows")
@Data
public class Show {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long showId;

    private double price;

    private LocalDate showDate;
    private LocalTime showTime;

    @ManyToOne
    @JoinColumn(name = "movie_id", nullable = false)
    private Movie movie;

    @ManyToOne
    @JoinColumn(name = "screen_id", nullable = false)
    private Screen screen;
}


//import com.fasterxml.jackson.annotation.JsonFormat;
//import com.fasterxml.jackson.annotation.JsonIgnore;
//import jakarta.persistence.*;
//import lombok.Data;
//
//import java.time.LocalDate;
//import java.time.LocalTime;
//import java.util.List;
//
//@Entity
//@Table(name = "shows")
//@Data
//public class Show {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long showId;
//
////    private LocalDate showDate;   // Correct type
////    private LocalTime showTime;   // Correct type
//@Column(nullable = false)
//    private double price;
//
//    @Column(nullable = false)
//    @JsonFormat(pattern = "yyyy-MM-dd")
//    private LocalDate showDate;
//
//
//    @Column(nullable = false)
//    @JsonFormat(pattern = "HH:mm:ss")
//    private LocalTime showTime;
//
//
//    @ManyToOne(optional = false)
//    @JoinColumn(name = "movie_id", nullable = false)
//    private Movie movie;
//
//    @ManyToOne(optional = false)
//    @JoinColumn(name = "screen_id", nullable = false)
//    private Screen screen;
//
//    @OneToMany(mappedBy = "show", cascade = CascadeType.ALL, orphanRemoval = true)
//    @JsonIgnore
//    private List<Booking> bookings;
//}
