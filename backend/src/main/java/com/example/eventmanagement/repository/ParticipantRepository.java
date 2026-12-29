package com.example.eventmanagement.repository;
import com.example.eventmanagement.entity.Participant;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ParticipantRepository extends JpaRepository<Participant, Long> {}
