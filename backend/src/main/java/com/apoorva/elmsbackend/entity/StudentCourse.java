package com.apoorva.elmsbackend.entity;

import com.apoorva.elmsbackend.role.CourseType;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
public class StudentCourse {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId;
    private Long moduleId;

    @Enumerated(EnumType.STRING)
    private CourseType type;
}
