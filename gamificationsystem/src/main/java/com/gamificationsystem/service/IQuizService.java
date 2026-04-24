package com.gamificationsystem.service;

import com.gamificationsystem.entity.Question;

import java.util.List;

public interface IQuizService {

    public List<Question> getQuestionsByCategory(String category);
}
