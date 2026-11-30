import { Link } from "react-router-dom";

export default function Home({ user }) {
  return (
    <main style={{ maxWidth: "600px", margin: "40px auto", padding: "0 16px" }}>
      <h1 id="project-name">FinTrack</h1>
      <p>Track your daily expenses, monthly budgets, savings goals, and recurring bills in one place.</p>
      {user ? (
        <Link to="/dashboard">Go to your Dashboard</Link>
      ) : (
        <div style={{ display: "flex", gap: "12px" }}>
          <Link to="/register">Get Started</Link>
          <Link to="/login">Login</Link>
        </div>
      )}
    </main>
  );
}
