package com.example.eventmanagement.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
public class Booking {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "event_id")
    private Event event;
    @ManyToOne(optional = false) @JoinColumn(name = "participant_id")
    private Participant participant;
    @NotNull private LocalDateTime bookingDate;
    private String status = "CONFIRMED";

    public Booking() {}
    @PrePersist void onCreate() { if (bookingDate == null) bookingDate = LocalDateTime.now(); }
    public Long getId() { return id; }
    public Event getEvent() { return event; }
    public void setEvent(Event event) { this.event = event; }
    public Participant getParticipant() { return participant; }
    public void setParticipant(Participant participant) { this.participant = participant; }
    public LocalDateTime getBookingDate() { return bookingDate; }
    public void setBookingDate(LocalDateTime bookingDate) { this.bookingDate = bookingDate; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
