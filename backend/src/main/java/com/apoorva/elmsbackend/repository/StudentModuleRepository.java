package com.apoorva.elmsbackend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.apoorva.elmsbackend.entity.StudentModule;


public interface StudentModuleRepository extends JpaRepository<StudentModule, Long> {
	List<StudentModule> findByStudent_Id(Long studentId);
	List<StudentModule> findByMentorId(Long mentorId);
	

	Optional<StudentModule> findByStudent_IdAndModule_Id(
		Long studentId,
		Long moduleId
		);
	void deleteByModule_Id(Long moduleId);
}
