// frontend/src/Register.jsx
import React, { useState } from "react";

export default function Register({ setToken, setUser, apiUrl }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      // 1) Try register
      const res = await fetch(`${apiUrl}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        // show helpful error
        setMsg(data.message || data.error || "Register failed");
        return;
      }

      // If backend returned token with register
      if (data.token) {
        setToken(data.token);
        // if backend returned user object
        if (data.user) setUser(data.user);
        else setUser({ email: form.email });
        return;
      }

      // If register succeeded but no token included, auto-login
      const loginRes = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, password: form.password }),
      });
      const loginData = await loginRes.json();
      if (!loginRes.ok) {
        setMsg(loginData.message || loginData.error || "Registered but login failed");
        return;
      }

      if (loginData.token) {
        setToken(loginData.token);
        // set a simple user object (backend may not return user)
        setUser(loginData.user || { email: form.email });
      } else {
        setMsg("Registered but no token returned");
      }
    } catch (err) {
      console.error("Register error:", err);
      setMsg("Network or server error during registration");
    }
  };

  return (
    <form onSubmit={submit} className="card">
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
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
        <button type="submit" className="btn">Register</button>
      </div>

      {msg && <p style={{ color: "red", marginTop: 8 }}>{msg}</p>}
    </form>
  );
}
