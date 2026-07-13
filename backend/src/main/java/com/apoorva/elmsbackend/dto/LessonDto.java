package com.apoorva.elmsbackend.dto;
 
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
 
@Data
@AllArgsConstructor
@NoArgsConstructor
public class LessonDto {
 
    private Long moduleId;
 
    private String title;
 
    private String content;
 
    private String videoUrl;
 
    private Integer orderIndex;
    
    private boolean completed;
}
 