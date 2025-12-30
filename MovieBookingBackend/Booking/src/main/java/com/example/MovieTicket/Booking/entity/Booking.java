package com.example.MovieTicket.Booking.entity;

import com.example.MovieTicket.Booking.enums.BookingStatus;
import com.example.MovieTicket.Booking.enums.PaymentStatus;


import com.example.MovieTicket.Booking.entity.Show;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Table(name = "booking")
@Data
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long bookingId;

    private Long userId;

    @ManyToOne
    @JoinColumn(name = "show_id", nullable = false)
    private Show show;

    private LocalDateTime bookingDate;
//    private String bookingStatus;
//    private String paymentStatus;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BookingStatus status;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PaymentStatus paymentStatus;

    @Column(nullable = false)
    private Double totalAmount;


}
