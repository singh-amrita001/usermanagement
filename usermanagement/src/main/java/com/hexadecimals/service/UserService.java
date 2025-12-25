package com.hexadecimals.service;

import java.util.List;

import com.hexadecimals.dto.UserDTO;
import com.hexadecimals.entity.User;

public interface UserService {

    User createUser(UserDTO dto);
    List<User> getAllUsers();
    User getUserById(Long id);
    User updateUser(Long id, UserDTO dto);
    void deleteUser(Long id);
}
