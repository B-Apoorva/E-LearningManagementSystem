package com.apoorva.elmsbackend.entity;


import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
public class Progress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId;
    private Long lessonId;
    private Long moduleId;
  
    private boolean completed;
}