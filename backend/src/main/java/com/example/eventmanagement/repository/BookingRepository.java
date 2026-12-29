package com.example.eventmanagement.repository;
import com.example.eventmanagement.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
public interface BookingRepository extends JpaRepository<Booking, Long> {}
