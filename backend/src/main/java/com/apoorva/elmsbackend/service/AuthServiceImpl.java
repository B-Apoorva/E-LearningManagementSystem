package com.apoorva.elmsbackend.service;

import org.springframework.stereotype.Service;

import com.apoorva.elmsbackend.dto.LoginRequestDto;
import com.apoorva.elmsbackend.entity.User;
import com.apoorva.elmsbackend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository repo;

    // Register user
    @Override
    public User register(User user) {
        return repo.save(user);
    }

    // Login user
    @Override
    public User login(LoginRequestDto req) {

        User user = repo.findByEmailAndPassword(
                req.getEmail(),
                req.getPassword()
        ).orElseThrow(() -> new RuntimeException("Invalid credentials"));

        return user;
    }
}
