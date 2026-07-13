package com.apoorva.elmsbackend.entity;
 
import java.util.List;
 
import com.apoorva.elmsbackend.role.ModuleType;
import com.fasterxml.jackson.annotation.JsonManagedReference;
 
import jakarta.persistence.*;
import lombok.Data;
 
@Entity
@Data
public class Module {
 
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
 
    private String title;
 
    private String description;
 
    private Long mentorId;
 
    @Enumerated(EnumType.STRING)
    private ModuleType type;
    
    private boolean globalModule = false;
 
     private boolean active = true;
    
    @Transient
    private Integer progress =0;
    
    @JsonManagedReference
    @OneToMany(
        mappedBy = "module",
        cascade = CascadeType.ALL,
        fetch = FetchType.EAGER
    )
    private List<Lesson> lessons;
    
    

}
 