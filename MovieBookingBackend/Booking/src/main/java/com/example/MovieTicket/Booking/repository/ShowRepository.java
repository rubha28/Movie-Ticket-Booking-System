package com.example.MovieTicket.Booking.repository;

import com.example.MovieTicket.Booking.entity.Show;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


@Repository
public interface ShowRepository extends JpaRepository<Show, Long> {
   // List<Show> findByMovieMovieId(Long movieId);
   @Query("""
   SELECT s FROM Show s
   JOIN s.screen sc
   WHERE sc.theater.theaterId = :theaterId
   """)
   List<Show> findByTheater_TheaterId(Long theaterId);

   List<Show> findByScreen_ScreenId(Long screenId);

   List<Show> findByMovie_MovieId(Long movieId);




}


