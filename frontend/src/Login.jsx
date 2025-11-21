// frontend/src/Login.jsx
import React, { useState } from "react";

export default function Login({ setToken, setUser, apiUrl }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const res = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setMsg(data.message || data.error || "Login failed");
        return;
      }

      if (data.token) {
        setToken(data.token);
        // backend may or may not return user; fall back to the email
        setUser(data.user || { email: form.email });
      } else {
        setMsg("Login succeeded but no token returned");
      }
    } catch (err) {
      console.error("Login error:", err);
      setMsg("Network or server error during login");
    }
  };

  return (
    <form onSubmit={submit} className="card">
      <input
        placeholder="Email"
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />
      <input
        placeholder="Password"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />

      <div style={{ marginTop: 8 }}>
        <button type="submit" className="btn">Login</button>
      </div>

      {msg && <p style={{ color: "red", marginTop: 8 }}>{msg}</p>}
    </form>
  );
}
