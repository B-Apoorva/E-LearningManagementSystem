package com.apoorva.elmsbackend.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.apoorva.elmsbackend.dto.StudentProgressDTO;
import com.apoorva.elmsbackend.entity.Lesson;
import com.apoorva.elmsbackend.entity.Module;
import com.apoorva.elmsbackend.entity.StudentCourse;
import com.apoorva.elmsbackend.entity.StudentModule;
import com.apoorva.elmsbackend.entity.User;
import com.apoorva.elmsbackend.repository.LessonRepository;
import com.apoorva.elmsbackend.repository.ModuleRepository;
import com.apoorva.elmsbackend.repository.StudentCourseRepository;
import com.apoorva.elmsbackend.repository.StudentModuleRepository;
import com.apoorva.elmsbackend.repository.UserRepository;
import com.apoorva.elmsbackend.role.CourseType;
import com.apoorva.elmsbackend.role.ModuleType;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MentorServiceImpl implements MentorService {

    private final UserRepository userRepo;
    private final ModuleRepository moduleRepository;
    private final LessonRepository lessonRepo;
    private final StudentModuleRepository studentModuleRepo;
    private final StudentCourseRepository studentCourseRepo;
    private final  StudentService studentService;
   
    
    @Override
    public List<User> getStudents(Long mentorId) {
        return userRepo.findByMentorId(mentorId)
        		.stream()
        		.filter(User::isActive)
        		.toList();
    }

    
    @Override
    public Module createModule(Module module) {

        
        if (module.getTitle() == null || module.getTitle().isEmpty()) {
            throw new RuntimeException("Module title is required");
        }

        if (module.getDescription() == null || module.getDescription().isEmpty()) {
            throw new RuntimeException("Module description is required");
        }

        if (module.getMentorId() == null) {
            throw new RuntimeException("mentorId is required");
        }

       
        module.setType(ModuleType.MENTOR);
        
        module.setGlobalModule(false);

     
        module.setActive(true);

        
        System.out.println(" Saving module: " + module);

        
        Module savedModule = moduleRepository.save(module);

        System.out.println(" Module saved with ID: " + savedModule.getId());

        return savedModule;
    }
    
    @Override
    public List<Module> getModulesByMentor(Long mentorId) {
        return moduleRepository.findByMentorId(mentorId);
    }
    
    
    @Override
    public String assignModule(Long studentId, Long moduleId) {
     
        Module module = moduleRepository.findById(moduleId)
                .orElseThrow(() ->
                        new RuntimeException("Module not found"));
     
        User student = userRepo.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException("Student not found"));
     
        Long mentorId = module.getMentorId();
        if (studentModuleRepo
        		.findByStudent_IdAndModule_Id(studentId, moduleId)
        		.isPresent()) {
        	return "Module already assigned";
        }
        StudentModule sm = new StudentModule();
     
      
        sm.setStudent(student);
     
        sm.setModule(module);
     
        
        sm.setAssignedBy("MENTOR");
     
        sm.setMentorId(mentorId);
        boolean alreadyAssigned = 
        		studentModuleRepo.findByStudent_Id(studentId)
        		.stream()
        		.anyMatch(m ->
        	    m.getModule().getId().equals(moduleId));
        if(alreadyAssigned) {
        	return "Module already assigned";
        }
     
        studentModuleRepo.save(sm);
     
        return "Module assigned successfully";
    }
     

    // Delete Module
    @Override
    public void deleteModule(Long moduleId) {
        moduleRepository.deleteById(moduleId);
    }

    // Add Lesson
    @Override
    public Lesson addLesson(Lesson lesson) {

        if (lesson.getTitle() == null || lesson.getTitle().isEmpty()) {
            throw new RuntimeException("Lesson title is required");
        }

        return lessonRepo.save(lesson);
    }

    //Delete Lesson
    @Override
    public void deleteLesson(Long lessonId) {
        lessonRepo.deleteById(lessonId);
    }
    
    @Override
    public void enrollMentor(Long mentorId, Long moduleId) {

        StudentCourse sc = new StudentCourse();

        sc.setStudentId(mentorId);
        sc.setModuleId(moduleId);
        sc.setType(CourseType.SELF); 

        studentCourseRepo.save(sc);
    }
    
    @Override
    public List<Module> getEnrolledModules(Long mentorId) {

        List<StudentCourse> list =
            studentCourseRepo.findByStudentId(mentorId);

        List<Long> moduleIds = list.stream()
            .map(StudentCourse::getModuleId)
            .toList();

        return moduleRepository.findAllById(moduleIds);
    }
   
   /*  
    @Override
    public List<StudentProgressDTO> getStudentProgress(
            Long studentId) {
     
        List<StudentModule> modules =
                studentModuleRepo
                        .findByStudent_Id(studentId);
     
        return modules.stream()
                .map(sm -> {
     
                    StudentProgressDTO dto =
                            new StudentProgressDTO();
     
                    dto.setModuleId(
                            sm.getModule().getId());
     
                    dto.setModuleName(
                            sm.getModule().getTitle());
     
                    dto.setProgressPercentage(
                            sm.getProgressPercentage());
     
                    return dto;
                })
                .toList();
    }*/
    
    @Override
    public List<StudentProgressDTO> getStudentProgress(
            Long studentId) {

        List<StudentModule> modules =
                studentModuleRepo.findByStudent_Id(studentId);

        return modules.stream()
                .map(sm -> {

                    StudentProgressDTO dto =
                            new StudentProgressDTO();

                    dto.setModuleId(sm.getModule().getId());

                    dto.setModuleName(sm.getModule().getTitle());

                    Map<String, Object> progressMap =
                            studentService.getProgress(
                                    studentId,
                                    sm.getModule().getId());

                    dto.setProgressPercentage(
                            (Integer) progressMap.get("progress"));

                    return dto;
                })
                .toList();
    }
}