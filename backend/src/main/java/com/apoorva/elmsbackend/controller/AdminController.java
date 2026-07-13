package com.apoorva.elmsbackend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.apoorva.elmsbackend.entity.Lesson;
import com.apoorva.elmsbackend.entity.Module;
import com.apoorva.elmsbackend.entity.User;
import com.apoorva.elmsbackend.service.AdminService;
import com.apoorva.elmsbackend.service.StudentService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService service;
    private final StudentService studentService;

  

    @GetMapping("/users")
    public List<User> getUsers() {
        return service.getAllUsers();
    }

    @PutMapping("/users/{id}")
    public User toggleUser(@PathVariable Long id) {
        return service.toggleUser(id);
    }
    

    @PutMapping("/modules/{id}")
    public void toggleModule(@PathVariable Long id) {
        service.toggleModule(id);
    }

    @PostMapping("/assign-mentor")
    public String assignMentor(
            @RequestBody Map<String, Long> request) {
     
        Long studentId = request.get("studentId");
        Long mentorId = request.get("mentorId");
     
        service.assignMentor(studentId, mentorId);
     
        return "Mentor assigned successfully";
    }
     


    @PostMapping("/modules")
    public Module createGlobalModule(@RequestBody Module module) {
        return service.createGlobalModule(module); 
    }
    
    // Get all GLOBAL modules
    @GetMapping("/modules")
    public List<Module> getGlobalModules() {
        return service.getGlobalModules();
    }
    
    
    @DeleteMapping("/modules/{id}")
    public void deleteModule(@PathVariable Long id) {
        service.deleteModule(id);
    }

    //Create lesson for any global module
    @PostMapping("/lessons")
    public Lesson createLesson(@RequestParam Long moduleId,@RequestBody Lesson lesson ) {
        return service.createLesson(moduleId, lesson);
    }
    
    

    // Delete lesson
    @DeleteMapping("/lessons/{id}")
    public void deleteLesson(@PathVariable Long id) {
        service.deleteLesson(id);
    }

    
    @GetMapping("/progress/{studentId}/{moduleId}")
    public Map<String, Object> getProgress(
            @PathVariable Long studentId,
            @PathVariable Long moduleId) {

        return studentService.getProgress(studentId, moduleId);
    }
    
    @GetMapping("/mentors")
    public List<User> getMentors(){
    	return service.getMentors();
    }
    
    
    @GetMapping("/mentor/{mentorId}/students")
    public List<User> getStudentsByMentor(
            @PathVariable Long mentorId) {
     
        return service.getStudentsByMentor(mentorId);
    }
}