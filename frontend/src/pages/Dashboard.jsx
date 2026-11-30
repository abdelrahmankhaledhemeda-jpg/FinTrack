export default function Dashboard({ user }) {
  return (
    <main style={{ maxWidth: "700px", margin: "40px auto", padding: "0 16px" }}>
      <h2>Welcome, {user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Your teammates will link their use cases (Transactions, Budgets, Savings Goals, Bills, Categories) here.</p>
    </main>
  );
}
