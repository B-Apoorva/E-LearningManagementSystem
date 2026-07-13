package com.apoorva.elmsbackend.dto;
 
import lombok.Data;
 
@Data
public class StudentProgressDTO {
 
    private Long moduleId;
  
    private String moduleName;
 
    private Integer progressPercentage;
}
 