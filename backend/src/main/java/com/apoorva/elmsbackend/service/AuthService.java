package com.apoorva.elmsbackend.service;

import com.apoorva.elmsbackend.dto.LoginRequestDto;
import com.apoorva.elmsbackend.entity.User;

public interface AuthService {
    User register(User user);
    User login(LoginRequestDto request);
}
