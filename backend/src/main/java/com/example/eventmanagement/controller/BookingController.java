package com.example.eventmanagement.controller;
import com.example.eventmanagement.entity.*;
import com.example.eventmanagement.repository.*;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import jakarta.validation.Valid;
import java.util.List;

@RestController @RequestMapping("/api/bookings")
public class BookingController {
    private final BookingRepository bookings;
    private final EventRepository events;
    private final ParticipantRepository participants;
    public BookingController(BookingRepository b, EventRepository e, ParticipantRepository p) { bookings=b; events=e; participants=p; }
    @GetMapping public List<Booking> all() { return bookings.findAll(); }
    @PostMapping public Booking create(@Valid @RequestBody BookingRequest request) {
        Event event = events.findById(request.eventId()).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Event not found"));
        Participant participant = participants.findById(request.participantId()).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Participant not found"));
        Booking booking = new Booking(); booking.setEvent(event); booking.setParticipant(participant);
        booking.setStatus("CONFIRMED"); return bookings.save(booking);
    }
    public record BookingRequest(@NotNull Long eventId, @NotNull Long participantId) {}
}
