package com.apoorva.elmsbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.apoorva.elmsbackend.entity.Lesson;

import java.util.List;

public interface LessonRepository extends JpaRepository<Lesson, Long> {
    List<Lesson> findByModuleId(Long moduleId);
    List<Lesson> findByModuleIdOrderByOrderIndexAsc(Long moduleId);
    void deleteByModuleId(Long moduleId);
}