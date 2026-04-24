package com.gamificationsystem.service;

import com.gamificationsystem.dto.LeaderboardResponse;
import com.gamificationsystem.dto.LoginRequest;
import com.gamificationsystem.dto.RegisterRequest;
import com.gamificationsystem.entity.User;

import java.util.List;

public interface IUserService {


    public User register(RegisterRequest request);

    public User login(LoginRequest request);

    public List<LeaderboardResponse> getLeaderboard();

    public List<LeaderboardResponse> getTop5();

    public User addPoints(Long userId, int points);

    public void resetAllPoints();

    public User addQuizPoints(String email, int score);
}
