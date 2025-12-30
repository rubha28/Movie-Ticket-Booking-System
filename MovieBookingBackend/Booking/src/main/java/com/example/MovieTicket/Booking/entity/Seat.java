package com.example.MovieTicket.Booking.entity;


import com.example.MovieTicket.Booking.entity.Screen;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "seat")
@Data
public class Seat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long seatId;

    private String seatNumber;   // A1, A2, B1...
    private String seatType;     // NORMAL, VIP

    @ManyToOne
    @JoinColumn(name = "screen_id", nullable = false)
    private Screen screen;

    @ManyToOne
    @JoinColumn(name = "show_id")
    private Show show;

    private boolean booked;

    public boolean isBooked() {
        return booked;
    }

    public void setBooked(boolean booked) {
        this.booked = booked;
    }
}




//package com.example.MovieTicket.Booking.entity;
//
//
//import jakarta.persistence.*;
//import lombok.Data;
//
//@Entity
//@Table(name = "seat")
//@Data
//    public class Seat {
//        @Id
//        @GeneratedValue(strategy = GenerationType.IDENTITY)
//        private Long seatId;
//
//        private String seatNumber;
//        private String seatType;// NORMAL, VIP
//
//        private Boolean booked;
//
//    @ManyToOne
//        @JoinColumn(name = "screen_id", nullable = false)
//        private Screen screen;
//
//        @ManyToOne
//        @JoinColumn(name = "show_id")
//        private Show show;
//
//}
//
//
