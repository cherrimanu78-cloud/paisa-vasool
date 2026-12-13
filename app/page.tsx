"use client";
import { useState, useEffect } from "react";

type User = { name: string; phone: string; pass: string };

export default function Home() {
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("pv_current");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  function doAuth() {
    if (!phone || !pass) { setMsg("Phone & Password ivvu mama!"); return; }
    const all: User[] = JSON.parse(localStorage.getItem("pv_users") || "[]");

    if (authMode === "register") {
      if (!name) { setMsg("Name ivvu mama!"); return; }
      if (all.find((u) => u.phone === phone)) { setMsg("Ee number already undi, Login chey!"); return; }
      const newUser = { name, phone, pass };
      const updated = [...all, newUser];
      localStorage.setItem("pv_users", JSON.stringify(updated));
      localStorage.setItem("pv_current", JSON.stringify(newUser));
      setUser(newUser);
      setMsg("");
      return;
    }

    const found = all.find((u) => u.phone === phone && u.pass === pass);
    if (!found) { setMsg("Phone / Password thappu mama!"); return; }
    localStorage.setItem("pv_current", JSON.stringify(found));
    setUser(found);
    setMsg("");
  }

  function doLogout() {
    localStorage.removeItem("pv_current");
    setUser(null);
    setName(""); setPhone(""); setPass("");
  }

  if (user) {
    return (
      <div style={{ padding: 20, fontFamily: "sans-serif", maxWidth: 420, margin: "auto" }}>
        <h1 style={{ color: "#e11d48" }}>Paisa Vasool 🔥</h1>
        <div style={{ background: "#fff1f2", padding: 16, borderRadius: 12 }}>
          <h2>Hi, {user.name} 👋</h2>
          <p>Phone: {user.phone}</p>
          <p style={{ color: "green" }}>Login Success - Welcome to Paisa Vasool!</p>
          <button onClick={doLogout} style={{ background: "#111", color: "#fff", padding: "10px 16px", borderRadius: 8, border: "none" }}>Logout</button>
        </div>
        <p style={{ marginTop: 20, fontSize: 14, color: "#666" }}>Ikkada nunchi nuvvu Orders, Offers chudochu mama!</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif", maxWidth: 420, margin: "auto" }}>
      <h1 style={{ color: "#e11d48", textAlign: "center" }}>Paisa Vasool 🔥</h1>
      <p style={{ textAlign: "center" }}>Paisa Vasool App ki Welcome!</p>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button onClick={() => setAuthMode("login")} style={{ flex: 1, padding: 10, borderRadius: 8, background: authMode === "login" ? "#e11d48" : "#eee", color: authMode === "login" ? "#fff" : "#000", border: "none" }}>Login</button>
        <button onClick={() => setAuthMode("register")} style={{ flex: 1, padding: 10, borderRadius: 8, background: authMode === "register" ? "#e11d48" : "#eee", color: authMode === "register" ? "#fff" : "#000", border: "none" }}>Register</button>
      </div>
      {authMode === "register" && (
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nee Peru" style={{ width: "100%", padding: 12, marginBottom: 10, borderRadius: 8, border: "1px solid #ddd" }} />
      )}
      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone Number" style={{ width: "100%", padding: 12, marginBottom: 10, borderRadius: 8, border: "1px solid #ddd" }} />
      <input value={pass} onChange={(e) => setPass(e.target.value)} type="password" placeholder="Password" style={{ width: "100%", padding: 12, marginBottom: 10, borderRadius: 8, border: "1px solid #ddd" }} />
      {msg && <p style={{ color: "red" }}>{msg}</p>}
      <button onClick={doAuth} style={{ width: "100%", padding: 12, background: "#e11d48", color: "#fff", border: "none", borderRadius: 8, fontWeight: "bold" }}>
        {authMode === "login" ? "LOGIN" : "REGISTER"}
      </button>
      <p style={{ textAlign: "center", fontSize: 12, color: "#888", marginTop: 12 }}>OTP tharvatha add cheddam mama!</p>
    </div>
  );
}