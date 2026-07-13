package com.apoorva.elmsbackend.service;

import java.util.List;

import com.apoorva.elmsbackend.entity.Lesson;
import com.apoorva.elmsbackend.entity.Module;
import com.apoorva.elmsbackend.entity.User;

public interface AdminService {

    List<User> getAllUsers();

    User toggleUser(Long id);

    void toggleModule(Long id);

    void assignMentor(Long studentId, Long mentorId);

    Module createGlobalModule(Module module);   

    List<Module> getGlobalModules();   
    

    void deleteModule(Long id);
    
    Lesson createLesson(Long moduleId, Lesson lesson);      

    void deleteLesson(Long lessonId);

	List<User> getMentors();
	List<User> getStudentsByMentor(Long mentorId);
	 
}