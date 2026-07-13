package com.apoorva.elmsbackend.entity;
 
import jakarta.persistence.*;
import lombok.Data;
 
@Entity
@Data
public class StudentModule {
 
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
 
    //relation with student
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "student_id")
    private User student;
 
    
    //relation with module
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "module_id")
    private Module module;
 
    private Long mentorId;
 
 
    private String assignedBy;
 
   private Integer progressPercentage = 0;
}
 