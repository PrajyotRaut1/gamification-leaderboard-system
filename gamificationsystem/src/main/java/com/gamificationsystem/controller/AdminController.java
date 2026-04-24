package com.gamificationsystem.controller;

import com.gamificationsystem.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequiredArgsConstructor
@RequestMapping("/admin")
public class AdminController {

    private final UserService userService;

    @PostMapping("/addPoints/{userId}")
    public ResponseEntity<?> addPoints(
            @PathVariable Long userId,
            @RequestParam int points) {

        return ResponseEntity.ok(userService.addPoints(userId, points));
    }

    @PostMapping("/reset")
    public ResponseEntity<?> resetAll() {
        userService.resetAllPoints();
        return ResponseEntity.ok("All points reset");
    }



}
