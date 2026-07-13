package com.apoorva.elmsbackend.repository;

import com.apoorva.elmsbackend.entity.User;
import com.apoorva.elmsbackend.role.Role;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    // Login
    Optional<User> findByEmailAndPassword(String email, String password);

    // Get students under a mentor
    List<User> findByMentorId(Long mentorId);

    //Get all mentors
    List<User> findByRole(Role role);

    // find mentor by name 
    Optional<User> findByNameAndRole(String name, Role role);
}