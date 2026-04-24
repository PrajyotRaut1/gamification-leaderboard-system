package com.gamificationsystem.service;

import com.gamificationsystem.dto.LeaderboardResponse;
import com.gamificationsystem.dto.LoginRequest;
import com.gamificationsystem.dto.RegisterRequest;
import com.gamificationsystem.entity.User;
import com.gamificationsystem.exception.ResourceNotFoundException;
import com.gamificationsystem.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService implements IUserService {

    private final UserRepository userRepository;


    @Override
    public User register(RegisterRequest request) {
        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(request.getPassword())
                .role(request.getRole().toUpperCase())
                .points(0)
                .build();

        return userRepository.save(user);
    }

    @Override
    public User login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        return user;
    }

    @Override
    public List<LeaderboardResponse> getLeaderboard() {
        List<User> users = userRepository.findAllByOrderByPointsDesc();

        List<LeaderboardResponse> result = new ArrayList<>();

        int rank = 1;
        int prevPoints = -1;
        int actualRank = 0;

        for (User user : users) {

            actualRank++;

            if (user.getPoints() != prevPoints) {
                rank = actualRank;
            }

            result.add(new LeaderboardResponse(
                    user.getName(),
                    user.getPoints(),
                    rank
            ));

            prevPoints = user.getPoints();
        }

        return result;
    }



    @Override
    public List<LeaderboardResponse> getTop5() {
        return getLeaderboard().stream().limit(5).toList();
    }

    @Override
    public User addPoints(Long userId, int points) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        user.setPoints(user.getPoints() + points);
        return userRepository.save(user);
    }

    @Override
    public void resetAllPoints() {

        List<User> users = userRepository.findAll();
        users.forEach(u -> u.setPoints(0));
        userRepository.saveAll(users);

    }

    @Override
    public User addQuizPoints(String email, int score) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        int points = 0;

        if (score == 5) {
            points = 20;
        } else if (score >= 3) {
            points = 10;
        } else if (score >= 1) {
            points = 5;
        }
        // ❌ score = 0 → 0 points

        user.setPoints(user.getPoints() + points);

        return userRepository.save(user);
    }
    }

