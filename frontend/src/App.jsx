import React, { useState, useEffect } from "react";
import Register from "./Register";
import Login from "./Login";
import Expenses from "./Expenses";

const API = import.meta.env.VITE_API_URL;

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");

    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [token, user]);

  const handleLogout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <div className="container">
      <header className="app-header">
        <h1 className="brand">Expense Tracker</h1>

        {token && (
          <div className="header-right">
            <span className="user-email">{user?.email || ""}</span>
            <button className="btn small" onClick={handleLogout}>Logout</button>
          </div>
        )}
      </header>

      {!token ? (
        <main className="auth-grid">
          <section className="card">
            <h2>Register</h2>
            <Register setToken={setToken} setUser={setUser} apiUrl={API} />
          </section>

          <section className="card">
            <h2>Login</h2>
            <Login setToken={setToken} setUser={setUser} apiUrl={API} />
          </section>
        </main>
      ) : (
        <main>
          <Expenses token={token} apiUrl={API} />
        </main>
      )}
    </div>
  );
}
