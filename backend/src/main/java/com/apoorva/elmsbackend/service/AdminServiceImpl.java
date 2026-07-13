package com.apoorva.elmsbackend.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.apoorva.elmsbackend.entity.Lesson;
import com.apoorva.elmsbackend.entity.Module;
import com.apoorva.elmsbackend.entity.User;
import com.apoorva.elmsbackend.repository.LessonRepository;
import com.apoorva.elmsbackend.repository.ModuleRepository;
import com.apoorva.elmsbackend.repository.ProgressRepository;
import com.apoorva.elmsbackend.repository.StudentCourseRepository;
import com.apoorva.elmsbackend.repository.StudentModuleRepository;
import com.apoorva.elmsbackend.repository.UserRepository;
import com.apoorva.elmsbackend.role.ModuleType;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepo;
    private final ModuleRepository moduleRepo;
    private final LessonRepository lessonRepo;
    private final StudentModuleRepository studentModuleRepo;
    private final StudentCourseRepository studentCourseRepo;
    private final ProgressRepository progressRepo;


    

    @Override
    public List<User> getAllUsers() {
        return userRepo.findAll();
    }

    @Override
    public User toggleUser(Long id) {
        User u = userRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        u.setActive(!u.isActive());

        return userRepo.save(u); 
    }

    @Override
    public void toggleModule(Long id) {
        Module m = moduleRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Module not found"));

        m.setActive(!m.isActive());
        moduleRepo.save(m);
    }

    @Override
    public void assignMentor(Long studentId, Long mentorId) {

        User student = userRepo.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        User mentor = userRepo.findById(mentorId)
                .orElseThrow(() -> new RuntimeException("Mentor not found"));

      
        if (student.getRole() != com.apoorva.elmsbackend.role.Role.STUDENT) {
            throw new RuntimeException("Selected user is not a Student");
        }

        if (mentor.getRole() != com.apoorva.elmsbackend.role.Role.MENTOR) {
            throw new RuntimeException("Selected user is not a Mentor");
        }

       
        student.setMentorId(mentorId);

        userRepo.save(student);
    }

  

    @Override
    public Module createGlobalModule(Module module) {
        module.setType(ModuleType.GLOBAL); 
        module.setGlobalModule(true);
        module.setActive(true);
        return moduleRepo.save(module);
    }

    @Override
    public List<Module> getGlobalModules() {
        return moduleRepo.findByType(ModuleType.GLOBAL);
    }
    
    @Override
    public void deleteModule(Long id) {

    	studentModuleRepo.deleteByModule_Id(id);
    	studentCourseRepo.deleteByModuleId(id);
    	progressRepo.deleteByModuleId(id);
    	
        lessonRepo.deleteByModuleId(id);

        moduleRepo.deleteById(id);
    }


    @Override
    public Lesson createLesson(Long moduleId, Lesson lesson) {

    Module module = moduleRepo.findById(moduleId)
        .orElseThrow(() -> new RuntimeException("Module not found"));

    lesson.setModule(module);

    return lessonRepo.save(lesson);
    }


    @Override
    public void deleteLesson(Long lessonId) {

    Lesson lesson = lessonRepo.findById(lessonId)
        .orElseThrow(() -> new RuntimeException("Lesson not found"));

    lessonRepo.delete(lesson);
    }

	@Override
	public List<User> getMentors() {
		
		return userRepo.findByRole(com.apoorva.elmsbackend.role.Role.MENTOR);
	}
	@Override
	public List<User> getStudentsByMentor(Long mentorId) {
	 

	    return userRepo.findByMentorId(mentorId)
	    		.stream()
	            .filter(User::isActive)
	            .collect(Collectors.toList());
	}
	 
	
}
