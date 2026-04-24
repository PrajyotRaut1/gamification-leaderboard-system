package com.gamificationsystem.repository;

import com.gamificationsystem.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

//    User findByEmpEmailIdAndEmpPassword(String empEmailId,String empPassword);

    Optional<User> findByEmail(String email);

    List<User> findAllByOrderByPointsDesc();

}
