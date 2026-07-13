package com.apoorva.elmsbackend.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.apoorva.elmsbackend.entity.Lesson;
import com.apoorva.elmsbackend.entity.Module;
import com.apoorva.elmsbackend.entity.Progress;
import com.apoorva.elmsbackend.entity.StudentCourse;
import com.apoorva.elmsbackend.entity.StudentModule;
import com.apoorva.elmsbackend.repository.LessonRepository;
import com.apoorva.elmsbackend.repository.ModuleRepository;
import com.apoorva.elmsbackend.repository.ProgressRepository;
import com.apoorva.elmsbackend.repository.StudentCourseRepository;
import com.apoorva.elmsbackend.repository.StudentModuleRepository;
import com.apoorva.elmsbackend.role.CourseType;
import com.apoorva.elmsbackend.role.ModuleType;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class StudentServiceImpl implements StudentService {

    private final LessonRepository lessonRepo;
    private final StudentCourseRepository scRepo;
    private final ProgressRepository progressRepo;
    private final ModuleRepository moduleRepo;
    private final StudentModuleRepository studentModuleRepo;
    
  
    @Override
    public Map<String, List<Module>> getCourses(Long studentId) {

        Map<String, List<Module>> result = new HashMap<>();

        List<Module> globalModules = moduleRepo.findByType(ModuleType.GLOBAL);

        List<StudentCourse> studentCourses = scRepo.findByStudentId(studentId);
        List<StudentModule> assignedStudentModules = studentModuleRepo.findByStudent_Id(studentId);
        List<Module> assignedModules = assignedStudentModules.stream()
                
                .map(StudentModule::getModule)
                
                .collect(Collectors.toList());     

        List<Module> selfModules = studentCourses.stream()
                .filter(sc -> sc.getType() == CourseType.SELF)
                .map(sc -> moduleRepo.findById(sc.getModuleId()).orElse(null))
                .filter(Objects::nonNull)
                .collect(Collectors.toList());


        globalModules.forEach(module -> {
        Map<String, Object> progress =
                getProgress(studentId, module.getId());
     
        module.setProgress(
                (Integer) progress.get("progress"));
    });
     
    assignedModules.forEach(module -> {
        Map<String, Object> progress =
                getProgress(studentId, module.getId());
     
        module.setProgress(
                (Integer) progress.get("progress"));
    });
     
    selfModules.forEach(module -> {
        Map<String, Object> progress =
                getProgress(studentId, module.getId());
     
        module.setProgress(
                (Integer) progress.get("progress"));
    });
     
    result.put("global", globalModules);
    result.put("assigned", assignedModules);
    result.put("self", selfModules);    

        return result;
    }

    @Override
    public List<Lesson> getLessons(Long moduleId) {
        return lessonRepo.findByModuleIdOrderByOrderIndexAsc(moduleId);
    }
    
    @Override
    public void addCourse(Long studentId, Long moduleId) {

        if (scRepo.findByStudentIdAndModuleId(studentId, moduleId).isEmpty()) {

            StudentCourse sc = new StudentCourse();
            sc.setStudentId(studentId);
            sc.setModuleId(moduleId);
            sc.setType(CourseType.SELF);

            scRepo.save(sc);
        }
    }

    @Override
    public void removeCourse(Long studentId, Long moduleId) {
        scRepo.deleteByStudentIdAndModuleId(studentId, moduleId);
    }


    @Override
    public void completeLesson(Long studentId, Long lessonId) {
     
        Lesson lesson = lessonRepo.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found"));
     
        Progress progress = progressRepo
                .findByStudentIdAndLessonId(studentId, lessonId)
                .orElse(null);
     
        if (progress == null) {
            progress = new Progress();
            progress.setStudentId(studentId);
            progress.setLessonId(lessonId);
            progress.setModuleId(lesson.getModule().getId());
        }

        progress.setCompleted(true);
        
        progressRepo.save(progress);
        
        System.out.println(
        	    "Progress saved for Student="
        	    + studentId
        	    + ", Lesson="
        	    + lessonId
        	    + ", Module="
        	    + lesson.getModule().getId()
        	);
         
        // UPDATE STUDENT MODULE PROGRESS
        Long moduleId = lesson.getModule().getId();
         
        Map<String, Object> progressMap =
                getProgress(studentId, moduleId);
         
        Integer percentage =
                (Integer) progressMap.get("progress");
      /*   
        studentModuleRepo
                .findByStudent_IdAndModule_Id(studentId, moduleId)
                .ifPresent(sm -> {
         
                    sm.setProgressPercentage(percentage);
         
                    studentModuleRepo.save(sm);
                });
         */
        
        studentModuleRepo
        .findByStudent_IdAndModule_Id(studentId, moduleId)
        .ifPresentOrElse(
            sm -> {

                sm.setProgressPercentage(percentage);

                studentModuleRepo.save(sm);

                System.out.println(
                        "Updated StudentModule progress = "
                                + percentage);
            },
            () -> {
                System.out.println(
                        "No StudentModule found for student "
                                + studentId
                                + " module "
                                + moduleId);
            });
    }
     

    @Override
    public Map<String, Object> getProgress(Long studentId, Long moduleId) {

        Map<String, Object> result = new HashMap<>();

        List<Lesson> lessons = lessonRepo.findByModuleId(moduleId);
        int totalLessons = lessons.size();

        int completedLessons = (int) progressRepo
                .findByStudentId(studentId)
                .stream()
                .filter(p ->
                        p.isCompleted() &&
                        p.getModuleId() != null &&
                        p.getModuleId().equals(moduleId))
                .count();

        int progress = totalLessons == 0 ? 0 :
                (completedLessons * 100 / totalLessons);

        result.put("totalLessons", totalLessons);
        result.put("completedLessons", completedLessons);
        result.put("progress", progress);

        return result;
    }

	@Override
	public List<StudentModule> getAssignedCourses(Long studentId) {
		
		return studentModuleRepo.findByStudent_Id(studentId);
	}
	@Override
	public Object getStudentDashboard(Long studentId) {
	 
	    return getCourses(studentId);
	}
}


