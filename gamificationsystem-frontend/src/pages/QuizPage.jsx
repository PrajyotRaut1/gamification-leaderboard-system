import React, { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import { useParams, useNavigate } from "react-router-dom";

function QuizPage() {

  const { category } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    API.get(`/user/quiz/${category}`)
      .then(res => setQuestions(res.data))
      .catch(err => console.error(err));
  }, [category]);

  const handleAnswer = (index, answer) => {
    setAnswers({ ...answers, [index]: answer });
  };

  const submitQuiz = async () => {
    let score = 0;

    questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) {
        score++;
      }
    });

    await API.post(`/user/submitQuiz?score=${score}`);

    alert(`✅ You scored ${score}/${questions.length}`);

    navigate("/user");
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
        
        {/* 🔙 Back Button */}
        <button 
          onClick={() => navigate("/user")}
          style={{
            marginBottom: "20px",
            padding: "8px 15px",
            background: "#ccc",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          ← Back
        </button>

        <h2>🧠 {category} Quiz</h2>

        {questions.map((q, i) => (
          <div 
            key={i} 
            style={{
              background: "#f9f9f9",
              padding: "15px",
              borderRadius: "10px",
              marginBottom: "15px"
            }}
          >
            <h4>{q.question}</h4>

            {[q.option1, q.option2, q.option3, q.option4].map((opt, idx) => {

              const isSelected = answers[i] === opt;

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(i, opt)}
                  style={{
                    display: "block",
                    width: "100%",
                    margin: "5px 0",
                    padding: "10px",
                    borderRadius: "6px",
                    border: isSelected ? "2px solid #4CAF50" : "1px solid #ccc",
                    background: isSelected ? "#d4edda" : "#fff",
                    cursor: "pointer",
                    textAlign: "left"
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        ))}

        {/* 🚀 Submit Button */}
        {questions.length > 0 && (
          <button
            onClick={submitQuiz}
            style={{
              width: "100%",
              padding: "12px",
              background: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              cursor: "pointer",
              marginTop: "10px"
            }}
          >
            Submit Quiz 🚀
          </button>
        )}
      </div>
    </>
  );
}

export default QuizPage;