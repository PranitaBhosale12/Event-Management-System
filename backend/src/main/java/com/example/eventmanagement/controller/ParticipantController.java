package com.example.eventmanagement.controller;
import com.example.eventmanagement.entity.Participant;
import com.example.eventmanagement.repository.ParticipantRepository;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/participants")
public class ParticipantController {
    private final ParticipantRepository repo;
    public ParticipantController(ParticipantRepository repo) { this.repo = repo; }
    @GetMapping public List<Participant> all() { return repo.findAll(); }
    @PostMapping public Participant create(@Valid @RequestBody Participant participant) { return repo.save(participant); }
}
