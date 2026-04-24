import React, { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function UserDashboard() {

  const navigate = useNavigate();

  // ✅ State first
  const [top5, setTop5] = useState([]);
  const [allUsers, setAllUsers] = useState([]);

  // ✅ Single data fetch function
  const fetchData = () => {
    API.get("/user/top5").then(res => setTop5(res.data));
    API.get("/user/leaderboard").then(res => setAllUsers(res.data));
  };

  // ✅ Only one useEffect
  useEffect(() => {
    fetchData();
  }, []);

  const getMedal = (rank) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return rank;
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>

        {/* 🎮 CATEGORY BUTTONS (UPDATED) */}
        <div style={{ marginBottom: "20px" }}>
          <h3>Select Quiz Category</h3>

          <button onClick={() => navigate("/quiz/JAVA")}>Java</button>
          <button onClick={() => navigate("/quiz/REACT")}>React</button>
          <button onClick={() => navigate("/quiz/JS")}>JavaScript</button>
          <button onClick={() => navigate("/quiz/HTML")}>HTML</button>
          <button onClick={() => navigate("/quiz/CSS")}>CSS</button>
        </div>

        {/* 🏆 TOP 5 */}
        <h2>🏆 Top 5 Players</h2>
        {top5.map((u, i) => (
          <div
            key={i}
            style={{
              background: "#ffeaa7",
              margin: "10px",
              padding: "15px",
              borderRadius: "10px",
              fontWeight: "bold",
            }}
          >
            {getMedal(u.rank)} {u.name} - {u.points} pts
          </div>
        ))}

        {/* 📊 FULL LEADERBOARD */}
        <h2>📊 Full Leaderboard</h2>
        {allUsers.map((u, i) => (
          <div
            key={i}
            style={{
              background: "#f5f5f5",
              margin: "8px",
              padding: "12px",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>{getMedal(u.rank)} {u.name}</span>
            <span>{u.points} pts</span>
          </div>
        ))}

      </div>
    </>
  );
}

export default UserDashboard;