import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Register() {

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
  });

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", data);
      alert("Registered Successfully");
      navigate("/login");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2>Register</h2>

        <input
          className="auth-input"
          placeholder="Name"
          onChange={(e)=>setData({...data,name:e.target.value})}
        />

        <input
          className="auth-input"
          placeholder="Email"
          onChange={(e)=>setData({...data,email:e.target.value})}
        />

        <input
          className="auth-input"
          type="password"
          placeholder="Password"
          onChange={(e)=>setData({...data,password:e.target.value})}
        />

        <select
          className="auth-input"
          onChange={(e)=>setData({...data,role:e.target.value})}
        >
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button className="auth-button" onClick={handleRegister}>
          Register
        </button>

        <p className="auth-link" onClick={()=>navigate("/login")}>
          Already have an account? Login
        </p>

      </div>
    </div>
  );
}

export default Register;