package com.apoorva.elmsbackend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.apoorva.elmsbackend.entity.Lesson;
import com.apoorva.elmsbackend.entity.Module;
import com.apoorva.elmsbackend.entity.StudentModule;
import com.apoorva.elmsbackend.service.StudentService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService service;

    //Get courses
    @GetMapping("/courses/{id}")
    public Map<String, List<Module>> getCourses(@PathVariable Long id) {
        return service.getCourses(id);
    }

    // Add courses
    @PostMapping("/course")
    public void addCourse(@RequestParam Long studentId,
                          @RequestParam Long moduleId) {
        service.addCourse(studentId, moduleId);
    }

    //Remove Course
    @DeleteMapping("/course")
    public void removeCourse(@RequestParam Long studentId,
                             @RequestParam Long moduleId) {
        service.removeCourse(studentId, moduleId);
    }

    // Get all lessons
    @GetMapping("/lessons/{moduleId}")
    public List<Lesson> getLessons(@PathVariable Long moduleId) {
        return service.getLessons(moduleId);
    }

    @PutMapping("/complete-lesson/{studentId}/{lessonId}")
    public String completeLesson(
            @PathVariable Long studentId,
            @PathVariable Long lessonId) {
     
        service.completeLesson(studentId, lessonId);
     
        return "Lesson completed";
    }
     

    //For module wise progress
    @GetMapping("/progress/{studentId}/{moduleId}")
    public Map<String, Object> getProgress(
            @PathVariable Long studentId,
            @PathVariable Long moduleId) {

        return service.getProgress(studentId, moduleId);
    }
    
    @GetMapping("/assigned-courses/{studentId}")
    public List<StudentModule> getAssignedCourses(@PathVariable Long studentId){
    	return service.getAssignedCourses(studentId);
    }
}
