
package com.example.eventmanagement.controller;

import com.example.eventmanagement.entity.Venue;
import com.example.eventmanagement.repository.VenueRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/venues")
@CrossOrigin(origins = "http://localhost:5173")
public class VenueController {

    private final VenueRepository venueRepository;

    public VenueController(VenueRepository venueRepository) {
        this.venueRepository = venueRepository;
    }

    @GetMapping
    public List<Venue> getAllVenues() {
        return venueRepository.findAll();
    }

    @PostMapping
    public Venue addVenue(@RequestBody Venue venue) {
        return venueRepository.save(venue);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Venue> updateVenue(
            @PathVariable Long id,
            @RequestBody Venue updatedVenue) {

        return venueRepository.findById(id)
                .map(venue -> {
                    venue.setName(updatedVenue.getName());
                    venue.setAddress(updatedVenue.getAddress());
                    venue.setCapacity(updatedVenue.getCapacity());

                    return ResponseEntity.ok(venueRepository.save(venue));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVenue(@PathVariable Long id) {
        if (!venueRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        venueRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
