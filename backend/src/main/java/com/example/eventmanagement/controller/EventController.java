package com.example.eventmanagement.controller;

import com.example.eventmanagement.entity.Event;
import com.example.eventmanagement.entity.Venue;
import com.example.eventmanagement.repository.EventRepository;
import com.example.eventmanagement.repository.VenueRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/events")
public class EventController {
    private final EventRepository events;
    private final VenueRepository venues;
    public EventController(EventRepository events, VenueRepository venues) { this.events = events; this.venues = venues; }

    @GetMapping public List<Event> all() { return events.findAll(); }
    @GetMapping("/{id}") public Event one(@PathVariable Long id) {
        return events.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Event not found"));
    }
    @PostMapping public Event create(@Valid @RequestBody Event event) {
        attachVenue(event); return events.save(event);
    }
    @PutMapping("/{id}") public Event update(@PathVariable Long id, @Valid @RequestBody Event input) {
        Event event = one(id);
        event.setName(input.getName()); event.setDescription(input.getDescription());
        event.setEventDate(input.getEventDate()); event.setStartTime(input.getStartTime());
        event.setEndTime(input.getEndTime()); event.setLocation(input.getLocation());
        event.setCapacity(input.getCapacity()); event.setVenue(input.getVenue());
        attachVenue(event); return events.save(event);
    }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) {
        events.delete(one(id));
    }
    private void attachVenue(Event event) {
        if (event.getVenue() != null && event.getVenue().getId() != null) {
            event.setVenue(venues.findById(event.getVenue().getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Venue not found")));
        } else event.setVenue(null);
    }
}
