// frontend/src/Expenses.jsx
import React, { useEffect, useState } from "react";

export default function Expenses({ token, apiUrl }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ amount: "", category: "", description: "", date: "", recurring: false });
  const [summary, setSummary] = useState({ monthTotal: 0, byCategory: [] });
  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

  const load = async () => {
    try {
      const res = await fetch(`${apiUrl}/expenses`, { headers });
      const data = await res.json();
      if (res.ok) setItems(data);
      const sres = await fetch(`${apiUrl}/expenses/summary`, { headers });
      const sd = await sres.json();
      if (sres.ok) setSummary(sd);
    } catch (err) {
      console.error("load error", err);
    }
  };

  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${apiUrl}/expenses`, { method: "POST", headers, body: JSON.stringify(form) });
      const data = await res.json();
      if (res.ok) {
        setItems(prev => [data, ...prev]);
        setForm({ amount:"",category:"",description:"",date:"",recurring:false});
        load();
      } else {
        alert(data.error || data.message || "Create failed");
      }
    } catch (err) { console.error(err); }
  };

  const remove = async (id) => {
    if (!confirm("Delete this expense?")) return;
    const res = await fetch(`${apiUrl}/expenses/${id}`, { method: "DELETE", headers });
    if (res.ok) setItems(prev => prev.filter(x => x._id !== id));
    load();
  };

  const quickEdit = async (id) => {
    const newDesc = prompt("New description:");
    if (newDesc == null) return;
    const res = await fetch(`${apiUrl}/expenses/${id}`, { method: "PUT", headers, body: JSON.stringify({ description: newDesc }) });
    if (res.ok) load();
  };

  return (
    <div className="expenses">
      <div className="summary card">
        <h3>Month total: ₹{summary.monthTotal || 0}</h3>
        <div className="by-cat">
          {summary.byCategory && summary.byCategory.map(c => <div key={c._id}>{c._id}: ₹{c.total}</div>)}
        </div>
      </div>

      <form className="card add-form" onSubmit={create}>
        <input placeholder="Amount" type="number" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} required />
        <input placeholder="Category (Food, Rent...)" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} required />
        <input placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
        <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} />
        <label style={{marginLeft:8}}>
          <input type="checkbox" checked={form.recurring} onChange={e=>setForm({...form,recurring:e.target.checked})} /> Repeat
        </label>
        <button style={{marginLeft:8}}>Add Expense</button>
      </form>

      <ul className="list">
        {items.map(i => (
          <li key={i._id} className="card">
            <div className="row">
              <strong>₹{i.amount}</strong>
              <span>{new Date(i.date).toLocaleDateString()}</span>
            </div>
            <div>{i.category} • {i.description}</div>
            <div className="actions">
              <button onClick={()=>quickEdit(i._id)}>Edit</button>
              <button onClick={()=>remove(i._id)} style={{background:"#ef4444"}}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
