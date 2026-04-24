import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={{ display: "flex", justifyContent: "space-between", background: "#222", color: "#fff", padding: "10px" }}>
      <h3>Gamification System</h3>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Navbar;