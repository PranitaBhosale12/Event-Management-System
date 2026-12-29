package com.example.eventmanagement.controller;
import com.example.eventmanagement.repository.*;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController @RequestMapping("/api/dashboard")
public class DashboardController {
    private final EventRepository events; private final VenueRepository venues;
    private final ParticipantRepository participants; private final BookingRepository bookings;
    public DashboardController(EventRepository e, VenueRepository v, ParticipantRepository p, BookingRepository b) {
        events=e; venues=v; participants=p; bookings=b;
    }
    @GetMapping public Map<String, Long> stats() {
        return Map.of("events", events.count(), "venues", venues.count(),
                "participants", participants.count(), "bookings", bookings.count());
    }
}
