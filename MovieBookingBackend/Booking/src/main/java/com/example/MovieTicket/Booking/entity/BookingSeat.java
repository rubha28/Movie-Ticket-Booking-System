package com.example.MovieTicket.Booking.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "booking_seat")
@Data
public class BookingSeat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "show_id", nullable = false)
    private Show show;

    @ManyToOne
    @JoinColumn(name = "seat_id", nullable = false)
    private Seat seat;


    @ManyToOne
    @JoinColumn(name = "booking_id")
    private Booking booking;

    // getters and setters

    public Booking getBooking() {
        return booking;
    }

    public void setBooking(Booking booking) {
        this.booking = booking;
    }
}


//import com.fasterxml.jackson.annotation.JsonIgnore;
//import jakarta.persistence.*;
//import lombok.Data;
//
//@Entity
//@Table(name = "booking_seat")
//@Data
//public class BookingSeat {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    // Optional (if you use Booking table)
//    @ManyToOne(optional = false)
//    @JoinColumn(name = "booking_id")
//    @JsonIgnore
//    private Booking booking;
//
//    //  REQUIRED
//    @ManyToOne(optional = false)
//    @JoinColumn(name = "show_id", nullable = false)
//    @JsonIgnore
//    private Show show;
//
//    //  REQUIRED
//    @ManyToOne(optional = false)
//    @JoinColumn(name = "seat_id", nullable = false)
//    @JsonIgnore
//    private Seat seat;
//}
