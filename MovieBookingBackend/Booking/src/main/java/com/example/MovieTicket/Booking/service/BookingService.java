package com.example.MovieTicket.Booking.service;



import com.example.MovieTicket.Booking.entity.Booking;
import com.example.MovieTicket.Booking.entity.BookingSeat;
import com.example.MovieTicket.Booking.entity.Seat;
import com.example.MovieTicket.Booking.entity.Show;
import com.example.MovieTicket.Booking.enums.BookingStatus;
import com.example.MovieTicket.Booking.enums.PaymentStatus;
import com.example.MovieTicket.Booking.repository.BookingRepository;
import com.example.MovieTicket.Booking.repository.BookingSeatRepository;
import com.example.MovieTicket.Booking.repository.SeatRepository;
import com.example.MovieTicket.Booking.repository.ShowRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private ShowRepository showRepository;

    @Autowired
    private SeatRepository seatRepository;

    @Autowired
    private BookingSeatRepository bookingSeatRepository;

    // ✅ CREATE BOOKING
    public Booking createBooking(Long userId, Long showId, List<Long> seatIds) {

        // 🔍 DEBUG LOGS (PUT HERE)
        System.out.println("========== CREATE BOOKING ==========");
        System.out.println("UserId: " + userId);
        System.out.println("ShowId: " + showId);
        System.out.println("SeatIds received: " + seatIds);

        Show show = showRepository.findById(showId)
                .orElseThrow(() -> new RuntimeException("Show not found"));

        List<Seat> seats = seatRepository.findAllById(seatIds);

        System.out.println("Seats found count: " + seats.size());
        System.out.println("Show price: " + show.getPrice());

        double totalAmount = seats.size() * show.getPrice();

        Booking booking = new Booking();
        booking.setUserId(userId);
        booking.setShow(show);
        booking.setBookingDate(LocalDateTime.now());
        booking.setStatus(BookingStatus.CONFIRMED);
        booking.setPaymentStatus(PaymentStatus.SUCCESS);
        booking.setTotalAmount(totalAmount);

        Booking savedBooking = bookingRepository.save(booking);

        for (Seat seat : seats) {
            BookingSeat bs = new BookingSeat();
            bs.setBooking(savedBooking);
            bs.setShow(show);
            bs.setSeat(seat);
            bookingSeatRepository.save(bs);

            seat.setBooked(true);
            seatRepository.save(seat);
        }

        return savedBooking;
    }

    // ✅ GET ALL BOOKINGS
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // ✅ GET BOOKING BY ID
    public Optional<Booking> getBookingById(Long id) {
        return bookingRepository.findById(id);
    }

    // ✅ CANCEL BOOKING
    public void cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus(BookingStatus.CANCELLED);
        booking.setPaymentStatus(PaymentStatus.REFUNDED);
        booking.setTotalAmount(0.0);
        bookingRepository.save(booking);
    }
}
