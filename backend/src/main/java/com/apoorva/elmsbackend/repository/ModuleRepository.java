package com.apoorva.elmsbackend.repository;

import com.apoorva.elmsbackend.entity.Module;     
import com.apoorva.elmsbackend.role.ModuleType; 

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ModuleRepository extends JpaRepository<Module, Long> {

    List<Module> findByType(ModuleType type);

    List<Module> findByMentorId(Long mentorId);
}