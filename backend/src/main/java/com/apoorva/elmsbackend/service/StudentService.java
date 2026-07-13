package com.apoorva.elmsbackend.service;

import java.util.List;
import java.util.Map;

import com.apoorva.elmsbackend.entity.Module;
import com.apoorva.elmsbackend.entity.StudentModule;
import com.apoorva.elmsbackend.entity.Lesson;

public interface StudentService {

    
    Map<String, List<Module>> getCourses(Long studentId);

  
    List<Lesson> getLessons(Long moduleId);


    void addCourse(Long studentId, Long moduleId);

    void removeCourse(Long studentId, Long moduleId);
    
    void completeLesson(Long studentId, Long lessonId);
    
    Map<String, Object> getProgress(Long studentId, Long moduleId);
    
    
    List<StudentModule> getAssignedCourses(Long studentId);
    Object getStudentDashboard(Long studentId);
}