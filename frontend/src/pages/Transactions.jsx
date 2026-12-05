import { useEffect, useState } from "react";
const API = "http://localhost:3000/api/transactions";
const headers = () => ({ "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` });
export default function Transactions() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", amount: "", type: "expense", category: "Food" });
  const load = async () => { const r = await fetch(API, { headers: headers() }); if (r.ok) setItems(await r.json()); };
  useEffect(() => { load(); }, []);
  const add = async (e) => { e.preventDefault(); await fetch(API, { method: "POST", headers: headers(), body: JSON.stringify({ ...form, amount: Number(form.amount) }) }); setForm({ title: "", amount: "", type: "expense", category: "Food" }); load(); };
  const remove = async (id) => { await fetch(`${API}/${id}`, { method: "DELETE", headers: headers() }); load(); };
  const balance = items.reduce((s, t) => s + (t.type === "income" ? t.amount : -t.amount), 0);
  return (<div style={{ maxWidth: 650, margin: "30px auto", padding: 16 }}>
    <h2>Transactions (Balance: ${balance.toFixed(2)})</h2>
    <form onSubmit={add} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
      <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
      <input type="number" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
      <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option value="expense">Expense</option><option value="income">Income</option></select>
      <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
      <button type="submit">Add</button>
    </form>
    <ul>{items.map((t) => (<li key={t._id} style={{ marginBottom: 8 }}><strong>{t.title}</strong> ({t.category}) — {t.type === "income" ? "+" : "-"}${t.amount} <button onClick={() => remove(t._id)}>Delete</button></li>))}</ul>
  </div>);
}
