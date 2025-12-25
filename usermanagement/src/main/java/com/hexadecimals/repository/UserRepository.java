package com.hexadecimals.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.hexadecimals.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
}
