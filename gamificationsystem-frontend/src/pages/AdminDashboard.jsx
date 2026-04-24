import React, { useState, useEffect } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function AdminDashboard() {

  const [userId, setUserId] = useState("");
  const [points, setPoints] = useState("");

  const [top5, setTop5] = useState([]);
  const [allUsers, setAllUsers] = useState([]);

  const fetchData = () => {
    API.get("/user/top5").then(res => setTop5(res.data));
    API.get("/user/leaderboard").then(res => setAllUsers(res.data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addPoints = async () => {
    await API.post(`/admin/addPoints/${userId}?points=${points}`);
    alert("Points Added");
    fetchData(); // 🔁 refresh leaderboard
  };

  const reset = async () => {
    await API.post("/admin/reset");
    alert("All points reset");
    fetchData();
  };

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
        <h2>👑 Admin Panel</h2>

        {/* 🎯 Points Management */}
        <div style={{ marginBottom: "20px" }}>
          <input 
            placeholder="User ID" 
            onChange={(e)=>setUserId(e.target.value)} 
          />
          <input 
            placeholder="Points" 
            onChange={(e)=>setPoints(e.target.value)} 
          />

          <br /><br />

          <button onClick={addPoints}>Add Points</button>
          <button onClick={reset} style={{ marginLeft: "10px" }}>
            Reset All
          </button>
        </div>

        {/* 🏆 TOP 5 */}
        <h3>🏆 Top 5 Users</h3>
        {top5.map((u, i) => (
          <div key={i} style={{
            background: "#ffeaa7",
            padding: "10px",
            margin: "5px",
            borderRadius: "8px"
          }}>
            {getMedal(u.rank)} {u.name} - {u.points}
          </div>
        ))}

        {/* 📊 FULL LEADERBOARD */}
        <h3>📊 Full Leaderboard</h3>
        {allUsers.map((u, i) => (
          <div key={i} style={{
            background: "#f5f5f5",
            padding: "8px",
            margin: "5px",
            borderRadius: "6px",
            display: "flex",
            justifyContent: "space-between"
          }}>
            <span>{getMedal(u.rank)} {u.name}</span>
            <span>{u.points} pts</span>
          </div>
        ))}

      </div>
    </>
  );
}

export default AdminDashboard;