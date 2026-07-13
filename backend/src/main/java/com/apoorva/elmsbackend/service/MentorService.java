package com.apoorva.elmsbackend.service;

import java.util.List;

import com.apoorva.elmsbackend.dto.StudentProgressDTO;
import com.apoorva.elmsbackend.entity.Lesson;
import com.apoorva.elmsbackend.entity.User;
import com.apoorva.elmsbackend.entity.Module;


public interface MentorService {
    List<User> getStudents(Long mentorId);
    Module createModule(Module module);
    List<Module> getModulesByMentor(Long mentorId);
    String assignModule(Long studentId, Long moduleId);
    void deleteModule(Long moduleId);
    Lesson addLesson(Lesson lesson);
    void deleteLesson(Long lessonId);
    void enrollMentor(Long mentorId, Long moduleId);
    List<Module> getEnrolledModules(Long mentorId);
    List<StudentProgressDTO> getStudentProgress(Long studentId) ;
    }