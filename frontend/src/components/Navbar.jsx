import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  function handleLogout() {
    onLogout();
    navigate("/login");
  }

  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "12px 20px", borderBottom: "1px solid #ddd" }}>
      <Link to="/" style={{ fontWeight: "bold", textDecoration: "none", color: "#111" }}>
        FinTrack
      </Link>
      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        {user ? (
          <>
            <span>Hello, {user.name}</span>
            <Link to="/dashboard">Dashboard</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
