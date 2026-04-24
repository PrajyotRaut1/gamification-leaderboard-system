package com.gamificationsystem.controller;

import com.gamificationsystem.entity.User;
import com.gamificationsystem.service.UserService;
import com.gamificationsystem.service.QuizService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

@CrossOrigin(origins = "*")
@RestController
@RequiredArgsConstructor
@RequestMapping("/user")
public class UserController {

    private final UserService userService;
    private final QuizService quizService;

    // ✅ NEW: Get quiz by category (JAVA, REACT, etc.)
    @GetMapping("/quiz/{category}")
    public ResponseEntity<?> getQuizByCategory(@PathVariable String category) {
        return ResponseEntity.ok(quizService.getQuestionsByCategory(category));
    }

    // 🎯 Submit Quiz
    @PostMapping("/submitQuiz")
    public ResponseEntity<?> submitQuiz(
            @RequestParam int score,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return ResponseEntity.ok(
                userService.addQuizPoints(user.getEmail(), score)
        );
    }

    // 📊 Leaderboard
    @GetMapping("/leaderboard")
    public ResponseEntity<?> leaderboard() {
        return ResponseEntity.ok(userService.getLeaderboard());
    }

    // 🏆 Top 5
    @GetMapping("/top5")
    public ResponseEntity<?> top5() {
        return ResponseEntity.ok(userService.getTop5());
    }
}