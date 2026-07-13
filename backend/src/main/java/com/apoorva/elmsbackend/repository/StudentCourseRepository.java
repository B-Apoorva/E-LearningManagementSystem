package com.apoorva.elmsbackend.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.apoorva.elmsbackend.entity.StudentCourse;

import java.util.List;

public interface StudentCourseRepository extends JpaRepository<StudentCourse, Long> {

    // Get all courses for a student
    List<StudentCourse> findByStudentId(Long studentId);

    // Get specific course for a student 
    List<StudentCourse> findByStudentIdAndModuleId(Long studentId, Long moduleId);

    // Delete a course for a student
    void deleteByStudentIdAndModuleId(Long studentId, Long moduleId);
    void deleteByModuleId(Long moduleId);
}