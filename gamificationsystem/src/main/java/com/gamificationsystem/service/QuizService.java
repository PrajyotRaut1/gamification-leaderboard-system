package com.gamificationsystem.service;

import com.gamificationsystem.entity.Question;
import com.gamificationsystem.repository.QuestionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuestionRepository questionRepository;

    // ✅ Fetch questions by category
    public List<Question> getQuestionsByCategory(String category) {
        return questionRepository.findByCategory(category.toUpperCase());
    }
}