import { Link } from "react-router-dom";
export default function Dashboard({ user }) {
  return (
    <main style={{ maxWidth: "700px", margin: "40px auto", padding: "0 16px" }}>
      <h2>Welcome, {user.name}</h2>
      <p>Email: {user.email}</p>
      <p><div style={{ display: "flex", gap: "14px", marginTop: "20px", flexWrap: "wrap" }}>
  <Link to="/transactions">Transactions</Link>
  <Link to="/budgets">Budgets</Link>
  <Link to="/savings-goals">Savings Goals</Link>
  <Link to="/bills">Bills</Link>
  <Link to="/categories">Categories</Link>
</div> (Transactions, Budgets, Savings Goals, Bills, Categories) here.</p>
    </main>
  );
}
