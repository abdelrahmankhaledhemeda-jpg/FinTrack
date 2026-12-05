import { useEffect, useState } from "react";
const API = "http://localhost:3000/api/budgets";
const headers = () => ({ "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` });
export default function Budgets() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ category: "", limit: "", month: "2026-12" });
  const load = async () => { const r = await fetch(API, { headers: headers() }); if (r.ok) setItems(await r.json()); };
  useEffect(() => { load(); }, []);
  const add = async (e) => { e.preventDefault(); await fetch(API, { method: "POST", headers: headers(), body: JSON.stringify({ ...form, limit: Number(form.limit) }) }); setForm({ category: "", limit: "", month: "2026-12" }); load(); };
  const remove = async (id) => { await fetch(`${API}/${id}`, { method: "DELETE", headers: headers() }); load(); };
  return (<div style={{ maxWidth: 650, margin: "30px auto", padding: 16 }}>
    <h2>Monthly Budgets</h2>
    <form onSubmit={add} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
      <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
      <input type="number" placeholder="Limit ($)" value={form.limit} onChange={(e) => setForm({ ...form, limit: e.target.value })} required />
      <input placeholder="Month (YYYY-MM)" value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} required />
      <button type="submit">Add Budget</button>
    </form>
    <ul>{items.map((b) => (<li key={b._id} style={{ marginBottom: 8 }}><strong>{b.category}</strong> ({b.month}) — Limit: ${b.limit} <button onClick={() => remove(b._id)}>Delete</button></li>))}</ul>
  </div>);
}
