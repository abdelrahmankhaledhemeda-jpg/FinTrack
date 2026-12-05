import { useEffect, useState } from "react";
const API = "http://localhost:3000/api/savings-goals";
const headers = () => ({ "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` });
export default function SavingsGoals() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", targetAmount: "", savedAmount: 0 });
  const load = async () => { const r = await fetch(API, { headers: headers() }); if (r.ok) setItems(await r.json()); };
  useEffect(() => { load(); }, []);
  const add = async (e) => { e.preventDefault(); await fetch(API, { method: "POST", headers: headers(), body: JSON.stringify({ ...form, targetAmount: Number(form.targetAmount), savedAmount: 0 }) }); setForm({ name: "", targetAmount: "", savedAmount: 0 }); load(); };
  const add50 = async (g) => { await fetch(`${API}/${g._id}`, { method: "PUT", headers: headers(), body: JSON.stringify({ savedAmount: g.savedAmount + 50 }) }); load(); };
  const remove = async (id) => { await fetch(`${API}/${id}`, { method: "DELETE", headers: headers() }); load(); };
  return (<div style={{ maxWidth: 650, margin: "30px auto", padding: 16 }}>
    <h2>Savings Goals</h2>
    <form onSubmit={add} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
      <input placeholder="Goal Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      <input type="number" placeholder="Target ($)" value={form.targetAmount} onChange={(e) => setForm({ ...form, targetAmount: e.target.value })} required />
      <button type="submit">Add Goal</button>
    </form>
    <ul>{items.map((g) => (<li key={g._id} style={{ marginBottom: 8 }}><strong>{g.name}</strong> — ${g.savedAmount} / ${g.targetAmount} <button onClick={() => add50(g)}>+$50</button> <button onClick={() => remove(g._id)}>Delete</button></li>))}</ul>
  </div>);
}
