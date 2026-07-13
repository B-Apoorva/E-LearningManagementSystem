package com.apoorva.elmsbackend.entity;
 
import com.fasterxml.jackson.annotation.JsonBackReference;
 
import jakarta.persistence.*;
import lombok.Data;
 
@Entity
@Data
public class Lesson {
 
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
 
    private String title;
 
    private String content;
 
    private String videoUrl;
 
    private Integer orderIndex;
    
    //private boolean completed = false;
 
    @JsonBackReference
    @ManyToOne
    @JoinColumn(name = "module_id")
    private Module module;
    
    
}
 