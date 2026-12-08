"use client";
import { useState, useEffect, useRef } from "react";

const stores = [
  { name: "Flipkart", color: "#2874F0", btn: "#FF6B00", img: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=600" },
  { name: "AJIO", color: "#D4A017", btn: "#0B3D2E", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600" },
  { name: "Myntra", color: "#FF3F6C", btn: "#FF6B00", img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600" },
  { name: "Meesho", color: "#570D57", btn: "#0B3D2E", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600" },
  { name: "Amazon", color: "#FF9900", btn: "#FF6B00", img: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=600" },
];

function ScratchCard({ c, i, onScratch }: any) {
  const canvasRef = useRef<any>(null);
  const [done, setDone] = useState(c.scratched);
  useEffect(() => {
    if (!canvasRef.current || done) return;
    const cv = canvasRef.current; const ctx = cv.getContext("2d");
    ctx.fillStyle = "#C0C0C0"; ctx.fillRect(0, 0, 300, 80);
    ctx.fillStyle = "#555"; ctx.font = "bold 18px sans-serif"; ctx.fillText("✦ SCRATCH HERE ✦", 80, 45);
  }, [done]);
  const doScratch = (e: any) => {
    if (done) return; const cv = canvasRef.current; const ctx = cv.getContext("2d");
    const r = cv.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - r.top;
    ctx.globalCompositeOperation = "destination-out"; ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.fill();
  };
  const check = () => {
    const cv = canvasRef.current; const ctx = cv.getContext("2d");
    const d = ctx.getImageData(0, 0, 300, 80).data; let clear = 0;
    for (let k = 3; k < d.length; k += 4) { if (d[k] === 0) clear++; }
    if (clear > 1500) { setDone(true); onScratch(i); }
  };
  return (
    <div style={{ background: "linear-gradient(135deg,#0B3D2E,#FF6B00)", padding: 16, borderRadius: 16, marginBottom: 12, color: "#fff" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}><b>{c.store} - {c.orderId}</b><span style={{ fontSize: 11 }}>{c.date}</span></div>
      {done ? <div style={{ textAlign: "center", padding: "14px 0" }}><div style={{ fontSize: 30, fontWeight: "bold", color: "#FFD700" }}>₹{c.amount} Won! 🎉</div></div> : (
        <div style={{ position: "relative", marginTop: 12 }}>
          <div style={{ background: "linear-gradient(90deg,#FFD700,#FFF8DC)", color: "#0B3D2E", textAlign: "center", padding: 22, borderRadius: 12, fontWeight: "bold", fontSize: 22 }}>₹{c.amount} Inside! 🎁</div>
          <canvas ref={canvasRef} width={300} height={80} onMouseMove={doScratch} onTouchMove={doScratch} onMouseUp={check} onTouchEnd={check} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", borderRadius: 12, touchAction: "none" }} />
        </div>
      )}
      <div style={{ fontSize: 11, marginTop: 8, textAlign: "center" }}>{done ? "Scratch Completed ✅" : "👆 Vellu Tho Goku - Scratch Chey!"}</div>
    </div>
  );
}

export default function Home() {
  const [tab, setTab] = useState("home");
  const [photo, setPhoto] = useState(""); const [name, setName] = useState(""); const [phone, setPhone] = useState("");
  const [loggedIn, setLoggedIn] = useState(false); const [store, setStore] = useState("Flipkart");
  const [orderId, setOrderId] = useState(""); const [amount, setAmount] = useState(""); const [upi, setUpi] = useState("");
  const [orders, setOrders] = useState<any[]>([]); const [cards, setCards] = useState<any[]>([]);
  const [leavingTo, setLeavingTo] = useState(""); const [msg, setMsg] = useState("");
  const [adminPass, setAdminPass] = useState(""); const [isAdmin, setIsAdmin] = useState(false); const [approveAmt, setApproveAmt] = useState<any>({});
  useEffect(() => { setPhoto(localStorage.getItem("pv_photo") || ""); setName(localStorage.getItem("pv_name") || ""); setPhone(localStorage.getItem("pv_phone") || ""); if (localStorage.getItem("pv_login") === "yes") setLoggedIn(true); setOrders(JSON.parse(localStorage.getItem("pv_orders") || "[]")); setCards(JSON.parse(localStorage.getItem("pv_cards") || "[]")); }, []);
  const handlePhoto = (e: any) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const v = r.result as string; setPhoto(v); localStorage.setItem("pv_photo", v); }; r.readAsDataURL(f); };
  const doLogin = () => { if (!name || phone.length < 10) { alert("Name & Phone Petti Mama!"); return; } localStorage.setItem("pv_name", name); localStorage.setItem("pv_phone", phone); localStorage.setItem("pv_login", "yes"); setLoggedIn(true); setMsg("Login Success!"); setTab("home"); };
  const doSubmit = () => { if (!orderId || !amount || !upi) { alert("Anni Details Petti Mama!"); return; } const n = { store, orderId, amount, upi, date: new Date().toLocaleDateString(), status: "Pending", userName: name || "Guest", userPhone: phone || "" }; const no = [n, ...orders]; setOrders(no); localStorage.setItem("pv_orders", JSON.stringify(no)); setOrderId(""); setAmount(""); setUpi(""); setMsg("Order Submitted! Admin Approve Chesaka Card Vastadhi!"); setTab("wallet"); };
  const scratch = (i: number) => { const c = [...cards]; c[i].scratched = true; setCards(c); localStorage.setItem("pv_cards", JSON.stringify(c)); };
  const total = cards.filter((c: any) => c.scratched).reduce((s: any, c: any) => s + c.amount, 0);
  const doAdmin = () => { if (adminPass === "1234") { setIsAdmin(true); setMsg("Admin Login Success!"); } else alert("Wrong Password! 1234"); };
  const approve = (i: number) => { const amt = approveAmt[i]; if (!amt) { alert("Amount Enter Chey Mama!"); return; } const no = [...orders]; no[i].status = "Approved"; no[i].reward = amt; setOrders(no); localStorage.setItem("pv_orders", JSON.stringify(no)); const nc = [{ amount: Number(amt), store: no[i].store, orderId: no[i].orderId, date: new Date().toLocaleDateString(), scratched: false }, ...cards]; setCards(nc); localStorage.setItem("pv_cards", JSON.stringify(nc)); setMsg("Approved! User Ki Rs." + amt + " Card Vellindhi!"); };
  const reject = (i: number) => { const no = [...orders]; no[i].status = "Rejected"; setOrders(no); localStorage.setItem("pv_orders", JSON.stringify(no)); };
  if (leavingTo) return (<div style={{ padding: 30, textAlign: "center", fontFamily: "sans-serif" }}><h1>You are leaving Paisa Vasool</h1><p>You will go to {leavingTo}</p><button onClick={() => { window.open("https://www." + leavingTo.toLowerCase() + ".com", "_blank"); setLeavingTo(""); }} style={{ background: "#FF6B00", color: "#fff", padding: "12px 24px", border: "none", borderRadius: 30, fontWeight: "bold" }}>Continue</button><br /><button onClick={() => setLeavingTo("")} style={{ marginTop: 10, border: "none", background: "none" }}>Go Back</button></div>);
  return (
    <div style={{ maxWidth: 430, margin: "0 auto", minHeight: "100vh", background: "#FFF8EE", paddingBottom: 90, fontFamily: "sans-serif" }}>
      <div style={{ background: "#0B3D2E", color: "#fff", padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center", borderRadius: "0 0 24px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#FF6B00,#22c55e)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: "bold" }}>₹</div><b style={{ fontSize: 20 }}>Paisa Vasool</b></div>
        <div onClick={() => setTab("profile")}>{photo ? <img src={photo} style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover" }} /> : <div style={{ width: 40, height: 40, background: "rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>👤</div>}</div>
      </div>
      {msg && <div style={{ background: "#D1FAE5", padding: 10, margin: 12, borderRadius: 12, fontSize: 13, textAlign: "center" }}>{msg} <span onClick={() => setMsg("")}>✕</span></div>}
      {tab === "home" && <div style={{ padding: 16 }}><h1 style={{ fontSize: 28, lineHeight: 1.2, margin: 0 }}>Shop & Earn<br />Scratch Card Win</h1><p style={{ color: "#666", fontSize: 14 }}>Hi {loggedIn ? name : "Guest"}! Your favorite stores, with a little something back.</p><div style={{ background: "linear-gradient(90deg,#FF6B00,#0B3D2E)", color: "#fff", padding: 16, borderRadius: 16 }}><b>1 Order = 1 Scratch Card</b><div style={{ fontSize: 13 }}>Admin Approve Chesaka Card Vastadhi. Win ₹5 to ₹100.</div></div><h2 style={{ marginTop: 20 }}>Partner Stores</h2><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>{stores.map(s => <div key={s.name} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", border: "1px solid #eee" }}><div style={{ position: "relative" }}><img src={s.img} style={{ width: "100%", height: 130, objectFit: "cover" }} /><span style={{ position: "absolute", top: 8, left: 8, background: "#fff", padding: "6px 12px", borderRadius: 10, fontWeight: "bold", fontSize: 13, color: "#000" }}>{s.name}</span></div><div style={{ padding: 12 }}><div style={{ color: "#E65100", fontSize: 11, fontWeight: "bold", letterSpacing: 0.5 }}>1 ORDER = 1 SCRATCH CARD</div><b style={{ fontSize: 16, lineHeight: 1.2, display: "block", marginTop: 6 }}>Shop & Get 1 Scratch Card</b><p style={{ fontSize: 11, color: "#666", lineHeight: 1.4 }}>Win ₹5 to ₹100. Scratch Card is given by our app, not by store.</p><button onClick={() => setLeavingTo(s.name)} style={{ width: "100%", background: s.btn, color: "#fff", padding: 10, border: "none", borderRadius: 10, fontWeight: "bold" }}>Shop now →</button></div></div>)}</div></div>}
      {tab === "wallet" && <div style={{ padding: 16 }}><div style={{ background: "#0B3D2E", color: "#fff", padding: 20, borderRadius: 16 }}><div>Available Balance (Scratched Cards)</div><div style={{ fontSize: 32, fontWeight: "bold" }}>₹{total}.00</div><div>Total Cards: {cards.length} | Orders: {orders.length}</div></div><h3>🎫 My Scratch Cards</h3>{cards.length === 0 ? <div style={{ background: "#fff", padding: 16, borderRadius: 16 }}>No cards yet - Admin Approve Chesaka Vastadhi!</div> : cards.map((c: any, i: number) => <ScratchCard key={i} c={c} i={i} onScratch={scratch} />)}<h3>📦 My Orders</h3>{orders.map((o: any, i: number) => <div key={i} style={{ background: "#fff", padding: 14, borderRadius: 14, marginBottom: 8 }}><b>{o.store} - {o.orderId}</b><div>Amount ₹{o.amount} | {o.upi}</div><div>Status: {o.status} {o.reward ? "- Reward ₹" + o.reward : ""}</div></div>)}</div>}
      {tab === "submit" && <div style={{ padding: 16 }}><h2>Submit Order</h2><select value={store} onChange={e => setStore(e.target.value)} style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10 }}>{stores.map(s => <option key={s.name}>{s.name}</option>)}</select><input value={orderId} onChange={e => setOrderId(e.target.value)} placeholder="Order ID" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} /><input value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount ₹" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} /><input value={upi} onChange={e => setUpi(e.target.value)} placeholder="UPI ID" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} /><button onClick={doSubmit} style={{ width: "100%", marginTop: 14, background: "#FF6B00", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>Submit</button></div>}
      {tab === "profile" && <div style={{ padding: 16, textAlign: "center" }}><label>{photo ? <img src={photo} style={{ width: 110, height: 110, borderRadius: "50%", objectFit: "cover" }} /> : <div style={{ width: 110, height: 110, background: "#ddd", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, margin: "0 auto" }}>👤</div>}<input type="file" hidden onChange={handlePhoto} /></label><input value={name} onChange={e => setName(e.target.value)} placeholder="Name" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} /><input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} /><button onClick={doLogin} style={{ width: "100%", marginTop: 14, background: "#0B3D2E", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{loggedIn ? "Update ✅" : "Login / Sign Up"}</button></div>}
      {tab === "admin" && <div style={{ padding: 16 }}><h2>🔐 Admin Panel</h2>{!isAdmin ? <div style={{ background: "#fff", padding: 16, borderRadius: 16 }}><input type="password" value={adminPass} onChange={e => setAdminPass(e.target.value)} placeholder="Password - 1234" style={{ width: "100%", padding: 12, borderRadius: 12, boxSizing: "border-box" }} /><button onClick={doAdmin} style={{ width: "100%", marginTop: 12, background: "#0B3D2E", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>Admin Login</button></div> : <div><p>Total Orders: {orders.length} | Pending: {orders.filter((o: any) => o.status === "Pending").length}</p>{orders.map((o: any, i: number) => <div key={i} style={{ background: "#fff", padding: 14, borderRadius: 14, marginBottom: 10 }}><b>{o.store} - {o.orderId}</b><div>User: {o.userName} - {o.userPhone}</div><div>Order Amount ₹{o.amount} | {o.upi} | {o.date}</div><div>Status: {o.status}</div>{o.status === "Pending" && <div style={{ marginTop: 10 }}><input placeholder="Reward Amount Enter Chey Ex: 50" value={approveAmt[i] || ""} onChange={e => setApproveAmt({ ...approveAmt, [i]: e.target.value })} style={{ width: "100%", padding: 10, borderRadius: 10, boxSizing: "border-box" }} /><div style={{ display: "flex", gap: 8, marginTop: 8 }}><button onClick={() => approve(i)} style={{ flex: 1, background: "green", color: "#fff", padding: 10, border: "none", borderRadius: 20, fontWeight: "bold" }}>Approve + Give Card</button><button onClick={() => reject(i)} style={{ flex: 1, background: "red", color: "#fff", padding: 10, border: "none", borderRadius: 20, fontWeight: "bold" }}>Reject</button></div></div>}{o.status === "Approved" && <b style={{ color: "green" }}>Approved - Gave ₹{o.reward} Card ✅</b>}</div>)}</div>}</div>}
      <div style={{ position: "fixed", bottom: 0, maxWidth: 430, width: "100%", background: "#fff", borderTop: "1px solid #eee", display: "flex", justifyContent: "space-around", padding: "12px 0", fontSize: 11, fontWeight: "bold" }}><button onClick={() => setTab("home")} style={{ border: "none", background: "none" }}>🏠<br />Home</button><button onClick={() => setTab("wallet")} style={{ border: "none", background: "none" }}>👛<br />Wallet</button><button onClick={() => setTab("submit")} style={{ border: "none", background: "none" }}>📝<br />Submit</button><button onClick={() => setTab("profile")} style={{ border: "none", background: "none" }}>👤<br />Profile</button><button onClick={() => setTab("admin")} style={{ border: "none", background: "none", color: "red" }}>🔐<br />Admin</button></div>
    </div>
  );
}
