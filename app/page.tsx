"use client";
import { useState } from "react";

const stores = [
  { name: "Flipkart", tag: "Shop & Get 1 Scratch Card" },
  { name: "AJIO", tag: "Shop & Get 1 Scratch Card" },
  { name: "Myntra", tag: "Shop & Get 1 Scratch Card" },
  { name: "Meesho", tag: "Shop & Get 1 Scratch Card" },
  { name: "Amazon", tag: "Shop & Get 1 Scratch Card" },
];

export default function Home() {
  const [tab, setTab] = useState("home");
  const [photo, setPhoto] = useState<string | null>(null);
  const [leavingTo, setLeavingTo] = useState<string | null>(null);
  const [balance] = useState(0);

  // Photo Upload
  const handlePhoto = (e: any) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhoto(url);
      localStorage.setItem("paisa_photo", url);
    }
  };

  // Leaving Page - Cue Link Rule
  if (leavingTo) {
    return (
      <div className="min-h-screen bg-[#FFF8EE] p-6 flex flex-col items-center justify-center text-center">
        <h1 className="text-2xl font-bold">You are leaving Paisa Vasool</h1>
        <p className="mt-3 text-gray-600">You will be redirected to {leavingTo} via Affiliate Link.</p>
        <button onClick={() => setLeavingTo(null)} className="mt-6 bg-[#FF6B00] text-white px-6 py-3 rounded-full font-bold">Continue to {leavingTo}</button>
        <button onClick={() => setLeavingTo(null)} className="mt-3 text-gray-500">Go Back</button>
      </div>
    );
  }

  return (
    <div className="max-w-[430px] mx-auto min-h-screen bg-[#FFF8EE] pb-24">
      {/* HEADER */}
      <div className="bg-[#0B3D2E] text-white p-4 flex justify-between items-center rounded-b-3xl">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-green-500 rounded-full flex items-center justify-center text-xl font-bold">₹</div>
          <span className="font-bold text-xl">Paisa Vasool</span>
        </div>
        <label className="cursor-pointer">
          {photo ? <img src={photo} className="w-10 h-10 rounded-full object-cover border-2 border-white" /> : <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">👤</div>}
          <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
        </label>
      </div>

      {tab === "home" && (
        <div className="p-4">
          <h1 className="text-[28px] font-extrabold leading-tight">Shop & Earn<br />Scratch Card Win</h1>
          <p className="text-gray-500 text-sm mt-1">Your favorite stores, with a little something back.</p>

          <div className="bg-gradient-to-r from-[#FF6B00] to-[#0B3D2E] text-white p-4 rounded-2xl mt-4">
            <p className="font-bold">1 Order = 1 Scratch Card</p>
            <p className="text-sm opacity-90">Win ₹5 to ₹100 - Scratch Card is given by Paisa Vasool, not by store.</p>
          </div>

          <h2 className="font-bold mt-5 mb-2">Partner Stores</h2>
          {stores.map((s) => (
            <div key={s.name} className="bg-white p-4 rounded-2xl shadow-sm mb-3">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-lg">{s.name}</h3>
                <span className="bg-orange-100 text-orange-600 text-[11px] px-2 py-1 rounded-full font-bold">1 ORDER = 1 SCRATCH CARD</span>
              </div>
              <p className="text-sm mt-1">{s.tag}</p>
              <p className="text-[11px] text-gray-500">Win ₹5 to ₹100. Scratch Card is given by Paisa Vasool, not by store.</p>
              <button onClick={() => setLeavingTo(s.name)} className="mt-3 w-full bg-[#0B3D2E] text-white py-2.5 rounded-full font-bold">Shop Now</button>
              <p className="text-[10px] text-center text-gray-400 mt-1">Via Affiliate Link - You will be redirected</p>
            </div>
          ))}

          <div className="bg-white p-4 rounded-2xl mt-2">
            <h3 className="font-bold">Customer Reviews</h3>
            <p className="text-sm text-gray-500 mt-1">Be first to review</p>
            <button className="mt-2 border px-4 py-2 rounded-full text-sm font-bold">Write Review</button>
          </div>

          <p className="text-[10px] text-gray-400 text-center mt-4 leading-relaxed">
            Paisa Vasool is not official app of Flipkart, AJIO, Myntra, Meesho, Amazon. We are affiliate partner. All trademarks belong to respective owners.
          </p>
        </div>
      )}

      {tab === "wallet" && (
        <div className="p-4">
          <div className="bg-[#0B3D2E] text-white p-5 rounded-2xl">
            <p className="text-sm opacity-80">Available Balance</p>
            <p className="text-3xl font-bold">₹{balance}.00</p>
          </div>
          <div className="bg-white p-4 rounded-2xl mt-3"><p className="font-bold">Scratch Cards</p><p className="text-sm text-gray-500">No scratch cards yet</p></div>
          <div className="bg-white p-4 rounded-2xl mt-3"><p className="font-bold">My Orders</p><p className="text-sm text-gray-500">No orders yet - Shop to earn</p></div>
        </div>
      )}

      {tab === "submit" && (
        <div className="p-4">
          <h2 className="font-bold text-xl">Submit Your Order</h2>
          <select className="w-full mt-4 p-3 rounded-xl border bg-white"><option>Select Store</option>{stores.map(s=><option key={s.name}>{s.name}</option>)}</select>
          <input placeholder="Order ID" className="w-full mt-3 p-3 rounded-xl border bg-white" />
          <input placeholder="Order Amount ₹" className="w-full mt-3 p-3 rounded-xl border bg-white" />
          <input placeholder="UPI ID" className="w-full mt-3 p-3 rounded-xl border bg-white" />
          <label className="block mt-3 bg-white p-4 rounded-xl border text-center cursor-pointer">Upload Screenshot<input type="file" className="hidden" /></label>
          <button className="w-full mt-4 bg-[#FF6B00] text-white py-3 rounded-full font-bold">Submit for Verification</button>
        </div>
      )}

      {tab === "profile" && (
        <div className="p-4 flex flex-col items-center">
          <label className="cursor-pointer relative">
            {photo ? <img src={photo} className="w-28 h-28 rounded-full object-cover" /> : <div className="w-28 h-28 bg-gray-200 rounded-full flex items-center justify-center text-4xl">👤</div>}
            <span className="absolute bottom-0 right-0 bg-[#FF6B00] text-white text-xs px-2 py-1 rounded-full">Upload Photo</span>
            <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
          </label>
          <p className="text-xs text-gray-500 mt-2">Take Photo / Choose from Gallery / Remove Photo</p>
          {photo && <button onClick={()=>setPhoto(null)} className="text-red-500 text-sm mt-1">Remove Photo</button>}
          <input placeholder="Name" className="w-full mt-5 p-3 rounded-xl border bg-white" />
          <input placeholder="Phone" className="w-full mt-3 p-3 rounded-xl border bg-white" />
          <button className="w-full mt-4 bg-[#0B3D2E] text-white py-3 rounded-full font-bold">Login / Sign Up</button>
        </div>
      )}

      {/* BOTTOM NAV */}
      <div className="fixed bottom-0 max-w-[430px] w-full bg-white border-t flex justify-around py-3 text-[11px] font-bold">
        <button onClick={()=>setTab("home")}>🏠<br/>Home</button>
        <button onClick={()=>setTab("home")}>🛍️<br/>Stores</button>
        <button onClick={()=>setTab("wallet")}>👛<br/>Wallet</button>
        <button onClick={()=>setTab("profile")}>👤<br/>Profile</button>
        <button onClick={()=>setTab("submit")}>📝<br/>Submit</button>
      </div>
    </div>
  );
      }
