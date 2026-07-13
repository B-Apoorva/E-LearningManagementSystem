package com.apoorva.elmsbackend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.apoorva.elmsbackend.dto.StudentProgressDTO;
import com.apoorva.elmsbackend.entity.Lesson;
import com.apoorva.elmsbackend.entity.Module;
import com.apoorva.elmsbackend.entity.User;
import com.apoorva.elmsbackend.repository.ModuleRepository;
import com.apoorva.elmsbackend.role.ModuleType;
import com.apoorva.elmsbackend.service.MentorService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/mentor")
@RequiredArgsConstructor
public class MentorController {

    private final MentorService service;
    private final ModuleRepository moduleRepo;
   

    @GetMapping("/students/{id}")
    public List<User> getStudents(@PathVariable Long id) {
        return service.getStudents(id);
    }

    @PostMapping("/modules")
    public Module createModule(@RequestBody Module module) {
        return service.createModule(module);
    }
    
    @GetMapping("/modules/{mentorId}")
    public List<Module> getModules(@PathVariable Long mentorId) {
        return service.getModulesByMentor(mentorId);
    }

    @PostMapping("/assign-module")
       public String assignModule(
               @RequestParam Long studentId,
               @RequestParam Long moduleId) {

           service.assignModule(studentId, moduleId);
           return "Module assigned ✅";
       }


    @DeleteMapping("/modules/{id}")
    public void deleteModule(@PathVariable Long id) {
        service.deleteModule(id);
    }

    @PostMapping("/lessons")
    public Lesson addLesson(@RequestBody Lesson lesson) {
        return service.addLesson(lesson);
    }

    @DeleteMapping("/lessons/{id}")
    public void deleteLesson(@PathVariable Long id) {
        service.deleteLesson(id);
    }
    
    @GetMapping("/global-modules")
    public List<Module> getGlobalModules() {
        return moduleRepo.findByType(ModuleType.GLOBAL);
    }
    
    @PostMapping("/enroll")
    public String enrollModule(
            @RequestParam Long mentorId,
            @RequestParam Long moduleId) {

        service.enrollMentor(mentorId, moduleId);
        return "Enrolled successfully ✅";
    }
    
    @GetMapping("/enrolled/{mentorId}")
    public List<Module> getEnrolledModules(@PathVariable Long mentorId) {
        return service.getEnrolledModules(mentorId);
    }
    @GetMapping("/student-progress/{studentId}")
    public List<StudentProgressDTO>  getStudentProgress(
            @PathVariable Long studentId) {
     
        return service.getStudentProgress(studentId);

    }
}
