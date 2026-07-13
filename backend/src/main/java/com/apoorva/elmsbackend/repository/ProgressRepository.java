package com.apoorva.elmsbackend.repository;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.apoorva.elmsbackend.entity.Progress;

import java.util.List;

public interface ProgressRepository extends JpaRepository<Progress, Long> {
    List<Progress> findByStudentId(Long studentId);
    
Optional<Progress> findByStudentIdAndLessonId(
        Long studentId,
        Long lessonId
);
void deleteByModuleId(Long moduleId);
}

