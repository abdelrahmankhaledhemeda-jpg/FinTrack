import { useEffect, useState } from "react";
const API = "http://localhost:3000/api/bills";
const headers = () => ({ "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` });
export default function Bills() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", amount: "", dueDate: "" });
  const load = async () => { const r = await fetch(API, { headers: headers() }); if (r.ok) setItems(await r.json()); };
  useEffect(() => { load(); }, []);
  const add = async (e) => { e.preventDefault(); await fetch(API, { method: "POST", headers: headers(), body: JSON.stringify({ ...form, amount: Number(form.amount) }) }); setForm({ name: "", amount: "", dueDate: "" }); load(); };
  const toggle = async (b) => { await fetch(`${API}/${b._id}`, { method: "PUT", headers: headers(), body: JSON.stringify({ isPaid: !b.isPaid }) }); load(); };
  const remove = async (id) => { await fetch(`${API}/${id}`, { method: "DELETE", headers: headers() }); load(); };
  return (<div style={{ maxWidth: 650, margin: "30px auto", padding: 16 }}>
    <h2>Recurring Bills</h2>
    <form onSubmit={add} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
      <input placeholder="Bill Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      <input type="number" placeholder="Amount ($)" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
      <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} required />
      <button type="submit">Add Bill</button>
    </form>
    <ul>{items.map((b) => (<li key={b._id} style={{ marginBottom: 8 }}><strong>{b.name}</strong> — ${b.amount} (Due: {b.dueDate?.slice(0, 10)}) [{b.isPaid ? "Paid" : "Unpaid"}] <button onClick={() => toggle(b)}>Toggle Paid</button> <button onClick={() => remove(b._id)}>Delete</button></li>))}</ul>
  </div>);
}
