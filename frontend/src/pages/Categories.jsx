import { useEffect, useState } from "react";
const API = "http://localhost:3000/api/categories";
const headers = () => ({ "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` });
export default function Categories() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", type: "expense" });
  const load = async () => { const r = await fetch(API, { headers: headers() }); if (r.ok) setItems(await r.json()); };
  useEffect(() => { load(); }, []);
  const add = async (e) => { e.preventDefault(); await fetch(API, { method: "POST", headers: headers(), body: JSON.stringify(form) }); setForm({ name: "", type: "expense" }); load(); };
  const remove = async (id) => { await fetch(`${API}/${id}`, { method: "DELETE", headers: headers() }); load(); };
  return (<div style={{ maxWidth: 650, margin: "30px auto", padding: 16 }}>
    <h2>Custom Categories</h2>
    <form onSubmit={add} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
      <input placeholder="Category Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option value="expense">Expense</option><option value="income">Income</option></select>
      <button type="submit">Add Category</button>
    </form>
    <ul>{items.map((c) => (<li key={c._id} style={{ marginBottom: 8 }}><strong>{c.name}</strong> ({c.type}) <button onClick={() => remove(c._id)}>Delete</button></li>))}</ul>
  </div>);
}
