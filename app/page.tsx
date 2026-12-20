"use client";
import { useState, useEffect, useRef } from "react";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, set, get, update, remove } from "firebase/database";
const firebaseConfig = {
apiKey: "AIzaSyAD0jdJd1ge2kVLaBo4boW92csfN4ZKcO0",
authDomain: "paisavasool-df44a.firebaseapp.com",
databaseURL: "https://paisavasool-df44a-default-rtdb.firebaseio.com",
projectId: "paisavasool-df44a",
storageBucket: "paisavasool-df44a.firebasestorage.app",
messagingSenderId: "152491499046",
appId: "1:152491499046:web:9ff88d0182c1ef61e7d0e7"
};
const firebaseApp = initializeApp(firebaseConfig);
const db = getDatabase(firebaseApp);
const ADMIN_PHONE = "7569250736";
const DEFAULT_REVIEWS:any[] = [
{name:"Rajesh", stars:5, text:"Super app mama! Flipkart lo order chesi scratch card geluchukunna!", date:"10/12/2025"},
{name:"Priya", stars:5, text:"First time doubt undhi, kani withdraw vachindhi!", date:"11/12/2025"},
{name:"Suresh Kumar", stars:5, text:"Myntra lo dress teesukunna, card lo Rs.30 gelichanu!", date:"11/12/2025"},
{name:"Lakshmi", stars:4, text:"Bagundi app, verification late ayyindhi kani money vachindhi!", date:"12/12/2025"},
{name:"Venkatesh", stars:5, text:"AJIO lo shoes order chesa, Rs.100 scratch card vachindhi!", date:"12/12/2025"}
];
const stores = [
{name:"Flipkart", btn:"#FF6B00", img:"https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=600", support:"https://www.flipkart.com/helpcentre", link:"https://fkrt.co/SeZ6Lm", desc:"Shop Hot Deals on Flipkart via our ExtraPe partner link."},
{name:"Myntra", btn:"#FF6B00", img:"https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600", support:"https://www.myntra.com/contactus", link:"https://myntr.in/H4Rfdz", desc:"Myntra End Of Season Sale - 50-80% Off."},
{name:"AJIO", btn:"#0B3D2E", img:"https://images.unsplash.com/photo-1445205170230-053b83016050?w=600", support:"https://www.ajio.com/help", link:"https://ajiio.co/icbL2b", desc:"AJIO Sitewide - 50-90% OFF."},
{name:"JioMart", btn:"#0B3D2E", img:"https://images.unsplash.com/photo-1542838132-92c53300491e?w=600", support:"https://www.jiomart.com/help", link:"https://bilty.co/vA4QYt", desc:"Shop & Save at JioMart."},
{name:"Agoda", btn:"#FF6B00", img:"https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600", support:"https://www.agoda.com/info/contact-agoda.html", link:"https://bilty.co/NsoDnr", desc:"Plan Your Next Getaway with Agoda!"},
{name:"Tata CLiQ", btn:"#0B3D2E", img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600", support:"https://www.tatacliq.com/help", link:"https://bilty.co/yyNx1Z", desc:"Shop at Tata CLiQ."},
{name:"realme", btn:"#FF6B00", img:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600", support:"https://www.realme.com/in/support", link:"https://bilty.co/LJh3G9", desc:"realme India - Latest smartphones."},
{name:"Meesho", btn:"#570D57", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600", support:"https://www.meesho.com/help", link:"https://www.meesho.com", desc:"Meesho - Low Price Fashion & Home. Top 10 Products below."}
];
function ScratchCard({ c, i, onScratch, T, onNextOrder }: any) {
const canvasRef = useRef<any>(null);
const [done, setDone] = useState(c.scratched);
useEffect(() => {
if (!canvasRef.current || done) return;
const cv = canvasRef.current;
const ctx = cv.getContext("2d");
ctx.fillStyle = "#C0C0C0";
ctx.fillRect(0, 0, 300, 80);
ctx.fillStyle = "#555";
ctx.font = "bold 18px sans-serif";
ctx.fillText(T.scratchHere, 80, 45);
}, [done]);
const doScratch = (e: any) => {
if (done) return;
const cv = canvasRef.current;
const ctx = cv.getContext("2d");
const r = cv.getBoundingClientRect();
const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
const y = (e.touches ? e.touches[0].clientY : e.clientY) - r.top;
ctx.globalCompositeOperation = "destination-out";
ctx.beginPath();
ctx.arc(x, y, 22, 0, Math.PI * 2);
ctx.fill();
};
const check = () => {
const cv = canvasRef.current;
const ctx = cv.getContext("2d");
const d = ctx.getImageData(0, 0, 300, 80).data;
let clear = 0;
for (let k = 3; k < d.length; k += 4) { if (d[k] === 0) clear++; }
if (clear > 1500) { setDone(true); onScratch(i); }
};
return (
<div style={{ background: "linear-gradient(135deg,#0B3D2E,#FF6B00)", padding: 16, borderRadius: 16, marginBottom: 12, color: "#fff" }}>
<div style={{ display: "flex", justifyContent: "space-between" }}>
<b>{c.store} - {c.orderId}</b>
<span style={{ fontSize: 11 }}>{c.date}</span>
</div>
{done ? (
<div style={{ textAlign: "center", padding: "14px 6px" }}>
<div style={{ fontSize: 32 }}>💃<span style={{ fontSize: 42 }}>🕺</span>💃</div>
<div style={{ fontSize: 11, marginTop: 2 }}>🪩 🎶 {T.danceText} 🎶 🪩</div>
<div style={{ fontSize: 32, fontWeight: "bold", color: "#FFD700", marginTop: 6 }}>Rs.{c.amount} {T.scratchWon}</div>
<div style={{ fontSize: 12, marginTop: 6 }}>{Number(c.amount) >= 100 ? T.nextHigh : Number(c.amount) >= 30 ? T.nextMid : T.nextLow}</div>
<button onClick={onNextOrder} style={{ marginTop: 10, background: "#fff", color: "#0B3D2E", border: "none", padding: "8px 16px", borderRadius: 20, fontWeight: "bold", fontSize: 12 }}>🛍️ {T.nextOrderBtn} →</button>
</div>
) : (
<div style={{ position: "relative", marginTop: 12 }}>
<div style={{ background: "linear-gradient(90deg,#FFD700,#FFF8DC)", color: "#0B3D2E", textAlign: "center", padding: 22, borderRadius: 12, fontWeight: "bold", fontSize: 22 }}>Rs.{c.amount} {T.scratchInside}</div>
<canvas ref={canvasRef} width={300} height={80} onMouseMove={doScratch} onTouchMove={doScratch} onMouseUp={check} onTouchEnd={check} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", borderRadius: 12, touchAction: "none" }} />
</div>
)}
<div style={{ fontSize: 11, marginTop: 8, textAlign: "center" }}>{done ? T.scratchDone : T.scratchHint}</div>
</div>
);
}const LANGS:any = {
te: {
hi:"Hi", welcome:"Nee Favorite Stores!", welcomeBack:"Welcome Back", welcomeBackSub:"Paisa Vasool ki malli vachav!",
reviewLocked:"Nee Peru - Marchalenu",
bannerTitle:"Store Lo Order Cheyandi! Scratch Card Geluchukondi!",
bannerSub:"Order Verify Ayyaka + Return Time Ayyaka - Card Unlock Avuthadhi!",
track:"Track Order", refer:"Refer & Earn", partner:"Partner Stores", shopNow:"Shop now",
how:"How It Works - 3 Steps:", how1:"1 Shop Now Click Chey", how2:"2 Order Submit Chey", how3:"3 Return Time + Verification Ayyaka Scratch Card Win Chey!",
wallet:"Wallet", submit:"Submit", info:"Info", profile:"Profile", home:"Home", balance:"Available Balance",
withdrawBtn:"Withdraw Now", myCards:"My Scratch Cards", myOrders:"My Orders", myWithdraws:"My Withdraws",
submitOrder:"Submit Order", orderId:"Order ID", amount:"Amount Rs.", submitBtn:"Submit",
trackTitle:"Track Order", trackBtn:"Track Chey", referTitle:"Refer & Earn!", copyShare:"WhatsApp Lo Share Chey",
loginBtn:"Login / Sign Up", adminBtn:"Admin Panel", withdrawable:"Withdrawable", withdrawn:"Withdrawn",
confirmed:"Confirmed", pending:"Pending", noCards:"No cards yet!", noOrders:"No Orders", noWithdraws:"No Withdraws Yet!",
reviewTitle:"App Reviews", reviewSub:"Nee Experience Ni Cheppu!", yourName:"Nee Peru", yourReview:"Nee Review Raayi...",
submitReview:"Review Post Chey", deleteBtn:"Delete", reviewThanks:"Review Post Ayyindhi!",
affiliateTitle:"Affiliate Disclosure",
affiliateText:"Paisa Vasool is an independent rewards app. We do not sell any products ourselves. All brand names belong to their owners.",
rulesTitle:"Rules: Fake Order ID petta kudadhu.", rulesBoxTitle:"Rules - Must Follow!", rulesHowTitle:"How It Works:",
submitDesc:"Order ID correct ga petti - Return Time + Verification Ayyaka reward vastadhi.",
billTitle:"Bill Upload", billSub:"Order Proof Kosam", trackDesc:"Nee Order ID Petti Chudu!", trackNotFound:"Order Dorakaledhu!",
trackAll:"Nee Anni Orders", trackClick:"Click Chesi Track Chey",
referHowTitle:"How Refer Works?", referHow1:"1 Code Friend Ki Pampu", referHow2:"2 Friend Order Cheyali", referHow3:"3 Admin Check Chesi Neeku Card Isthadu!",
referSub:"Friend Ni Piliste Extra Benefit!", referCodeSub:"Ee Code Tho Friend Sign Up Chesthe Extra Card!",
referRulesTitle:"Refer Rules - Card Ela Vasthundi?",
referRulesText:"1 Nee Code tho Friend Sign Up cheyali.\n2 Friend Order chesi Submit cheyali.\n3 Friend Order Approve ayyaka Admin check chesi neeku Manual ga 1 Extra Card isthadu.\n4 Auto ga raadu - Admin ye isthadu.\n5 Fake / Cancel = No Card.\n6 1 Friend = 1 Extra Card matrame.",
profileName:"Name", profilePhone:"Phone", profilePass:"Password", profileNewPass:"New Password",
profileForgot:"Forgot Password?", profileReset:"Reset Password", profileUpdate:"Update", profileLogout:"Logout",
profileShare:"App Ni Share Chey", profileRefer:"Friend Ni Piliste Extra Card!",
infoTitle:"Info", aboutTitle:"About Paisa Vasool",
aboutText:"Paisa Vasool is a rewards app from Rajahmundry, Andhra Pradesh. We help you earn scratch cards when you shop on Flipkart, Myntra, AJIO, JioMart, Agoda, Tata CLiQ, realme, Meesho via partner links.",
supportTitle:"Store Support",
supportText:"Order, delivery, return, refund - anni store ye chusthadhi. Paisa Vasool only scratch cards & rewards isthundi.",
termsTitle:"Terms & Conditions",
termsText:"1. 1 Order = 1 Scratch Card.\n2. Return / Cancel / Refund = No Card.\n3. Minimum Withdraw Rs.100.\n4. Fake Order ID = Account Block.\n5. Cards are given by Paisa Vasool only.",
privacyTitle:"Privacy Policy", privacyText:"We collect only Name, Phone & Order ID for rewards. We never sell your data.",
affTitle2:"Affiliate Disclosure - ExtraPe",
affText2:"This app contains affiliate links via ExtraPe. When you shop through our links, we may earn a small commission at no extra cost to you.",
contactTitle:"Contact Us", contactLine1:"Paisa Vasool - Rajahmundry, Andhra Pradesh",
contactEmail:"Email: paisavasool81@gmail.com", contactTime:"Mon - Sat, 10 AM - 7 PM", contactSunday:"Sunday - Holiday",
contactGrievTitle:"Grievance Kosam:", contactGrievText:"Order / Payment / Account issue unte same Email ki mail chey. 24-48 hrs lo reply istham.",
contactDeleteTitle:"Data Delete Kosam:", contactDeleteText:"Nee account & data delete cheyali ante same Email ki Delete My Data ani mail chey. 48 hrs lo delete chestham.",
storePartner:"PARTNER STORE", storeCardTitle:"1 Order = 1 Scratch Card", storeCardSub:"Shop & Get 1 Scratch Card. Win Rs.5 to Rs.500.",
storeTerms:"Important Terms", storeTerms1:"Always visit through our app / link.", storeTerms2:"Store returns & delivery - store rules apply.", storeTerms3:"Scratch Cards are given by Paisa Vasool only.",
storeRules:"Extra Rules", storeRulesText:"1. 24 Hrs Lo Order Submit Cheyali.\n2. Return Time Ayyaka Card Unlock Avuthundi.\n3. Fake Order = No Card + Block.",
storeShopBtn:"Shop at", storeAff:"We are an affiliate partner via ExtraPe. You pay the same price on store.",
storeBrand:"Brand names belong to their respective owners.", storeDiscl:"This is not the official store app.",
allStores:"All stores", walletTrackBtn:"Track", adminTitle:"Admin Panel", adminSecret:"Admin Panel - Secret",
adminLive:"Mandi Live Lo Unnaru!", adminPassPh:"Admin Password", adminLogin:"Admin Login", adminOrders:"Orders:",
adminWithdrawTitle:"Withdraw Requests", adminTotalOrders:"Total Orders", adminPending:"Pending", adminRejected:"Rejected",
adminWithdrawReq:"Withdraw Requests", adminWithdrawPaid:"Withdraw Paid", adminReviews:"Reviews - Admin Delete",
adminDeleteOrder:"Delete Order", adminDeleteWithdraw:"Delete Withdraw", adminApprove:"Approve + Give Card",
adminReject:"Reject", adminPaid:"Paid / Accept", loginTitle:"Shop Chey - Scratch Chey - Money Geluchuko!",
loginReg:"Register Chey", loginLog:"Login Chey", loginForgot:"Forgot Password?", loginBack:"Back to Login",
loginResetBtn:"Reset Password", loginNote:"Login Aithe App Open Avuthadhi.",
scratchHere:"SCRATCH HERE", scratchHint:"Vellu Tho Goku!", scratchDone:"Scratch Completed", scratchWon:"Won!",
scratchInside:"Inside!", danceText:"Lets Dance!", nextLow:"Parledhu mama! Next time inka pedda amount gelusukondi!",
nextMid:"Super mama! Inka ekkuva kottu!", nextHigh:"Jackpot mama! Nuvvu Super Lucky!", nextOrderBtn:"Next Order Chey",
totalCards:"Total Cards", totalOrders:"Orders", storyTitle:"Today Offers",
bannerUploadTitle:"Banner Photos", bannerUploadSub:"Photo Upload Chesthe Home Lo Vastadhi!", bannerUploadBtn:"Photo Upload Chey",
bannerRemove:"Remove Photo", adminTabBanner:"Banners", adminTabReviews:"Reviews", adminTabOrders:"Orders",
adminTabWithdraw:"Withdraws", adminTabRefer:"Refer Card", adminTabCards:"Cards", adminTabUsers:"Users",
adminTabLinks:"Links", storePhotoTitle:"Store Photos", storePhotoSub:"Store Photo Marchukovachu!",
storePhotoBtn:"Store Photo Upload Chey", storePhotoRemove:"Remove", adminTabStores:"Stores",
shopCardTitle:"1 Order = 1 Scratch Card", shopCardSub:"Win Rs.5 to Rs.500.", cardLabel:"1 ORDER = 1 SCRATCH CARD",
cardWin:"Win Rs.5 to Rs.500. Scratch Card ni Paisa Vasool App isthundi.",
submitting:"Submitting... Wait Mama!", orderSubmitted:"Order Submitted!",
orderSubmittedSub:"Admin approve chesaka card vasthundi... Wallet ki velthunnam...",
comingSoon:"Coming Soon... Scratch Chey!", pendingNoCard:"Pending Card Ledhu",
affRulesTitle:"Paisa Vasool App Rules - Card Ravali Ante Idhi Must!",
affRulesText:"1. Mana App lo Shop Now nundi matrame Store ki vellali.\n2. Vere Coupon vadakudadu - Vadithe Card Ravu.\n3. Link click chesi ventane Order cheyali.\n4. Return / Cancel / Refund cheste Card Ravu.\n5. Order Delivery + Return Time Ayyaka matrame Card vasthundi.\n6. Fake Order = Account Block.\n7. 1 Order = 1 Card matrame.",
partnerTitle:"Partner With Us!", partnerText:"Shopping App / Brand unna - Mana App lo mee Store ni pettukovalante - Mail cheyandi: paisavasool81@gmail.com",
partnerText2:"Meeru Shopping App / Brand naduputhunnara? Paisa Vasool lo mee Store ni chupinchukovalante - Mail cheyandi: paisavasool81@gmail.com - 24-48 hrs lo reply istham!",
partnerBtn:"Contact Us"
}
};
{tab === "wallet" && (
<div style={{ padding: 16 }}>
<div style={{ background: "#0B3D2E", color: "#fff", padding: 20, borderRadius: 16 }}>
<div>{T.balance}</div>
<div style={{ fontSize: 32, fontWeight: "bold" }}>Rs.{total}.00</div>
<div>{T.totalCards}: {myCards.length} | {T.totalOrders}: {myOrders.length} | Pending: {pendingOrdersCount}</div>
<div style={{ fontSize: 12, marginTop: 6 }}>Min Withdraw Rs.{minWithdraw}</div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
<div style={{ background: "#FFF8E1", padding: 14, borderRadius: 14, border: "1px dashed #FF9800" }}>
<small>{T.pending} - {pendingCardsCount} Cards</small>
<div style={{ fontSize: 22, fontWeight: "bold", color: "#8D4B00" }}>{pendingCardsCount > 0 ? "Locked" : "Rs.0.00"}</div>
<div style={{ fontSize: 11, color: "#666" }}>{pendingCardsCount > 0 ? T.comingSoon : T.pendingNoCard}</div>
</div>
<div style={{ background: "#E3F2FD", padding: 14, borderRadius: 14 }}>
<small>{T.confirmed}</small>
<div style={{ fontSize: 22, fontWeight: "bold", color: "#0D47A1" }}>Rs.{total}.00</div>
</div>
<div style={{ background: isWithdrawReady ? "#22c55e" : "#E8F5E9", padding: 14, borderRadius: 14 }}>
<small>{T.withdrawable} {isWithdrawReady ? "Ready!" : "Locked"}</small>
<div style={{ fontSize: 22, fontWeight: "bold" }}>Rs.{withdrawable}.00</div>
</div>
<div style={{ background: "#F5F5F5", padding: 14, borderRadius: 14 }}>
<small>{T.withdrawn}</small>
<div style={{ fontSize: 22, fontWeight: "bold" }}>Rs.{paidWithdrawn}.00</div>
</div>
</div>
{!isWithdrawReady && <div style={{ background: "#FFF7ED", border: "1px solid #FFD9B0", padding: 12, borderRadius: 12, marginTop: 12, fontSize: 13, textAlign: "center" }}>Rs.{minWithdraw} ayyaka matrame Withdraw - Ippudu Rs.{withdrawable} undhi. Inka Rs.{minWithdraw - withdrawable} kavali!</div>}
<button onClick={() => { if (!isWithdrawReady) { alert("Rs." + minWithdraw + " ayyaka matrame Withdraw!"); return; } setShowWithdrawForm(!showWithdrawForm); }} style={{ width: "100%", marginTop: 12, background: isWithdrawReady ? "#7B2FF7" : "#999", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{showWithdrawForm ? "Close" : T.withdrawBtn + " - Rs." + withdrawable}</button>
{showWithdrawForm && isWithdrawReady && (
<div style={{ background: "#fff", padding: 14, borderRadius: 14, marginTop: 10, border: "1px solid #eee" }}>
<b style={{ fontSize: 13 }}>UPI ID (or) Phone Number</b>
<input value={upi} onChange={e => setUpi(e.target.value)} placeholder="Ex: 1234567890 / 1234567890@okhdfc" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 8, boxSizing: "border-box" }} />
<input value={withdrawAmt} onChange={e => setWithdrawAmt(e.target.value)} placeholder={"Withdraw Amount - Min Rs." + minWithdraw + ", Max Rs." + withdrawable} style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} />
<button onClick={requestWithdraw} disabled={busy} style={{ width: "100%", marginTop: 10, background: busy ? "#999" : "#22c55e", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? T.submitting : "Confirm Withdraw"}</button>
</div>
)}
<div style={{ display: "flex", gap: 6, marginTop: 14 }}>
{["cards","orders","withdraws"].map(k => (
<button key={k} onClick={() => { setWalletTab(k); setOrderFilter("All"); }} style={{ flex: 1, padding: 10, borderRadius: 20, border: "none", background: walletTab === k ? "#0B3D2E" : "#fff", color: walletTab === k ? "#fff" : "#333", fontWeight: "bold", fontSize: 12 }}>{k === "cards" ? "My Cards" : k === "orders" ? "My Orders" : "My Withdraws"}</button>
))}
</div>
<div style={{ display: "flex", gap: 6, marginTop: 8 }}>
{["All","Pending","Approved","Rejected"].map(f => (
<button key={f} onClick={() => setOrderFilter(f)} style={{ flex: 1, padding: 8, borderRadius: 20, border: "none", background: orderFilter === f ? "#FF6B00" : "#fff", color: orderFilter === f ? "#fff" : "#333", fontWeight: "bold", fontSize: 12 }}>{f}</button>
))}
</div>
{walletTab === "withdraws" && (
<div style={{ marginTop: 12 }}>
<h3>{T.myWithdraws}</h3>
{myWithdraws.filter((w:any) => orderFilter === "All" ? true : w.status === orderFilter).length === 0 ? <div style={{ background: "#fff", padding: 14, borderRadius: 14 }}>{T.noWithdraws}</div> : myWithdraws.filter((w:any) => orderFilter === "All" ? true : w.status === orderFilter).map((w:any, i:number) => (
<div key={i} style={{ background: "#fff", padding: 12, borderRadius: 12, marginBottom: 8 }}>
<b>Rs.{w.amount} - {w.upi}</b>
<div style={{ fontSize: 12 }}>{w.date} - Status: {w.status} | Phone: {w.phone}</div>
</div>
))}
</div>
)}
{walletTab === "cards" && (
<div style={{ marginTop: 12 }}>
<h3>{T.myCards} - {orderFilter}</h3>
{myCards.filter((c:any) => orderFilter === "All" ? true : orderFilter === "Pending" ? !c.scratched : orderFilter === "Approved" ? c.scratched : false).length === 0 ? <div style={{ background: "#fff", padding: 16, borderRadius: 16 }}>{T.noCards}</div> : myCards.filter((c:any) => orderFilter === "All" ? true : orderFilter === "Pending" ? !c.scratched : orderFilter === "Approved" ? c.scratched : false).map((c:any, i:number) => (
<ScratchCard key={i} c={c} i={cards.indexOf(c)} onScratch={scratch} T={T} onNextOrder={() => { setTab("home"); setSelectedStore(null); }} />
))}
</div>
)}
{walletTab === "orders" && (
<div style={{ marginTop: 12 }}>
<h3>{T.myOrders} - {orderFilter}</h3>
{myOrders.filter((o:any) => orderFilter === "All" ? true : o.status === orderFilter).map((o:any, i:number) => (
<div key={i} style={{ background: "#fff", padding: 14, borderRadius: 14, marginBottom: 8 }}>
<b>{o.store} - {o.orderId}</b>
<div>Amount Rs.{o.amount} | {o.orderName || o.submitName || o.userName}</div>
<div>Status: {o.status} {o.rejectReason ? "- Reason: " + o.rejectReason : ""}</div>
{o.billPhoto && <img src={o.billPhoto} onClick={() => setZoomPhoto(o.billPhoto)} style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 10, marginTop: 8, cursor: "pointer" }} />}
{o.status === "Pending" && <button onClick={() => cancelOrder(o)} disabled={busy} style={{ border: "1px solid red", color: "red", background: "#fff", padding: "6px 12px", borderRadius: 8, marginTop: 6 }}>Cancel Order</button>}
</div>
))}
</div>
)}
</div>
)}
{tab === "submit" && (
<div style={{ padding: 16 }}>
<h2>{T.submitOrder}</h2>
<p style={{ fontSize: 12, color: "#666" }}>{T.submitDesc}</p>
<select value={store} onChange={e => setStore(e.target.value)} style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10 }}>
{stores.map(s => <option key={s.name}>{s.name}</option>)}
</select>
<input value={orderId} onChange={e => setOrderId(e.target.value)} placeholder={T.orderId + " - 6+ digits"} style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} />
<input value={amount} onChange={e => setAmount(e.target.value)} placeholder={T.amount} style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} />
<input value={submitName} onChange={e => setSubmitName(e.target.value)} placeholder="Your Name - Ex: Rajesh" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} />
<div style={{ background: "#fff", padding: 12, borderRadius: 12, marginTop: 10 }}>
<b style={{ fontSize: 13 }}>{T.billTitle} Compulsory</b>
<div style={{ fontSize: 11, color: "#666" }}>{T.billSub}</div>
<input type="file" accept="image/*" onChange={handleOrderPhoto} style={{ marginTop: 8 }} />
{orderPhoto && <img src={orderPhoto} style={{ width: "100%", borderRadius: 10, marginTop: 8 }} />}
</div>
{submitSuccess && <div style={{ background: "#D1FAE5", padding: 16, borderRadius: 14, marginTop: 12, textAlign: "center" }}><b>{T.orderSubmitted}</b><div style={{ fontSize: 12 }}>{T.orderSubmittedSub}</div></div>}
<button onClick={doSubmit} disabled={busy} style={{ width: "100%", marginTop: 14, background: busy ? "#999" : "#FF6B00", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? T.submitting : T.submitBtn}</button>
</div>
)}
{tab === "profile" && (
<div style={{ padding: 16, textAlign: "center" }}>
<label>
{photo ? <img src={photo} style={{ width: 110, height: 110, borderRadius: "50%", objectFit: "cover" }} /> : <div style={{ width: 110, height: 110, background: "#ddd", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, margin: "0 auto" }}>👤</div>}
<input type="file" hidden onChange={handlePhoto} />
</label>
<div style={{ background: "linear-gradient(135deg,#0B3D2E,#FF6B00)", color: "#fff", padding: 14, borderRadius: 14, marginTop: 12 }}>
<div style={{ fontSize: 12 }}>Your User ID</div>
<div style={{ fontSize: 22, fontWeight: "bold" }}>{userId}</div>
<button onClick={() => { navigator.clipboard.writeText(userId); setMsg("User ID Copy Ayyindhi! " + userId); }} style={{ marginTop: 8, background: "#fff", color: "#0B3D2E", border: "none", padding: "6px 14px", borderRadius: 20, fontWeight: "bold", fontSize: 12 }}>Copy User ID</button>
</div>
<input value={name} onChange={e => setName(e.target.value)} placeholder={T.profileName} style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} />
<input value={phone} onChange={e => setPhone(e.target.value)} placeholder={T.profilePhone} style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} />
<input value={pass} onChange={e => setPass(e.target.value)} placeholder={T.profilePass} type="password" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #ddd", marginTop: 8, boxSizing: "border-box" }} />
{showForgot ? (
<>
<input value={newPass} onChange={e => setNewPass(e.target.value)} placeholder={T.profileNewPass} type="password" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #ddd", marginTop: 8, boxSizing: "border-box" }} />
<button onClick={doForgot} disabled={busy} style={{ width: "100%", padding: 12, marginTop: 8, background: busy ? "#999" : "#FF9800", color: "#fff", border: "none", borderRadius: 12, fontWeight: "bold" }}>{busy ? T.submitting : T.profileReset}</button>
</>
) : <button onClick={() => setShowForgot(true)} style={{ border: "none", background: "none", color: "#0B3D2E", marginTop: 6, fontWeight: "bold" }}>{T.profileForgot}</button>}
<button onClick={doLogin} disabled={busy} style={{ width: "100%", marginTop: 14, background: busy ? "#999" : "#0B3D2E", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? T.submitting : T.profileUpdate}</button>
<button onClick={doLogout} style={{ width: "100%", marginTop: 8, background: "#fff", border: "1px solid #ddd", padding: 12, borderRadius: 30, fontWeight: "bold" }}>{T.profileLogout}</button>
<button onClick={shareApp} style={{ width: "100%", marginTop: 10, background: "#25D366", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{T.profileShare}</button>
<div onClick={() => setTab("refer")} style={{ background: "#FFF7ED", padding: 14, borderRadius: 14, marginTop: 14, cursor: "pointer", border: "1px solid #FFD9B0" }}>
<b>Refer & Earn - Nee Code: {referCode}</b>
<div style={{ fontSize: 12, color: "#666" }}>{T.profileRefer}</div>
</div>
{isAdminPhone && <div style={{ marginTop: 14 }}><button onClick={() => setTab("admin")} style={{ width: "100%", background: "red", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{T.adminBtn}</button></div>}
</div>
)}
{tab === "info" && (
<div style={{ padding: 16, background: "#FFF8EE" }}>
<h2>{T.infoTitle}</h2>
<div style={{ background: "#F3E5F5", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.partnerTitle}</b>
<p style={{ fontSize: 13, color: "#555" }}>{T.partnerText2}</p>
</div>
<div style={{ background: "#fff", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.aboutTitle}</b>
<p style={{ fontSize: 13, color: "#555" }}>{T.aboutText}</p>
</div>
<div style={{ background: "#FFFBEB", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.rulesBoxTitle}</b>
<p style={{ fontSize: 13, color: "#555", whiteSpace: "pre-line" }}>{T.termsText}</p>
</div>
<div style={{ background: "#FFF7ED", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.affRulesTitle}</b>
<p style={{ fontSize: 13, color: "#555", whiteSpace: "pre-line" }}>{T.affRulesText}</p>
</div>
<div style={{ background: "#fff", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.supportTitle}</b>
<p style={{ fontSize: 13, color: "#555" }}>{T.supportText}</p>
{stores.map(s => <button key={s.name} onClick={() => window.open(s.support, "_blank")} style={{ width: "100%", marginTop: 8, background: "#fff", border: "1px solid #ddd", padding: 12, borderRadius: 12, fontWeight: "bold", textAlign: "left" }}>{s.name} Support</button>)}
</div>
<div style={{ background: "#fff", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.termsTitle}</b>
<p style={{ fontSize: 13, color: "#555", whiteSpace: "pre-line" }}>{T.termsText}</p>
</div>
<div style={{ background: "#fff", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.privacyTitle}</b>
<p style={{ fontSize: 13, color: "#555" }}>{T.privacyText}</p>
</div>
<div style={{ background: "#FFF7ED", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.affTitle2}</b>
<p style={{ fontSize: 13, color: "#555" }}>{T.affText2}</p>
</div>
<div style={{ background: "#fff", padding: 16, borderRadius: 16 }}>
<b>{T.contactTitle}</b>
<p style={{ fontSize: 13, color: "#555" }}>{T.contactLine1}<br />{T.contactEmail}<br />{T.contactTime}<br />{T.contactSunday}</p>
<p style={{ fontSize: 12, color: "#555" }}>{T.contactGrievTitle} {T.contactGrievText}</p>
<p style={{ fontSize: 12, color: "#555" }}>{T.contactDeleteTitle} {T.contactDeleteText}</p>
</div>
</div>
)}
{tab === "admin" && (
<div style={{ padding: 16 }}>
{!isAdmin ? (
<div style={{ background: "#fff", padding: 16, borderRadius: 14 }}>
<h2>{T.adminSecret}</h2>
<div style={{ background: "#22c55e", color: "#fff", padding: "8px 12px", borderRadius: 20, display: "inline-block", fontSize: 13, fontWeight: "bold", marginBottom: 10 }}>Live: {liveCount} {T.adminLive}</div>
<input type="password" value={adminPass} onChange={e => setAdminPass(e.target.value)} placeholder={T.adminPassPh} style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", boxSizing: "border-box" }} />
<button onClick={doAdmin} disabled={busy} style={{ width: "100%", marginTop: 10, background: busy ? "#999" : "#0B3D2E", color: "#fff", padding: 12, border: "none", borderRadius: 10, fontWeight: "bold" }}>{busy ? T.submitting : T.adminLogin}</button>
</div>
) : (
<div>
<h2>{T.adminTitle}</h2>
<div style={{ background: "#22c55e", color: "#fff", padding: "8px 12px", borderRadius: 20, display: "inline-block", fontSize: 13, fontWeight: "bold", marginBottom: 10 }}>Live: {liveCount} {T.adminLive}</div>
<div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
{[["banners", T.adminTabBanner],["reviews", T.adminTabReviews],["orders", T.adminTabOrders],["withdraw", T.adminTabWithdraw],["refer", T.adminTabRefer],["cards", T.adminTabCards],["users", T.adminTabUsers],["links", T.adminTabLinks],["stores", T.adminTabStores]].map(([k,label]) => (
<button key={k} onClick={() => setAdminTab(k)} style={{ padding: "8px 12px", borderRadius: 20, border: "none", background: adminTab === k ? "#0B3D2E" : "#fff", color: adminTab === k ? "#fff" : "#333", fontWeight: "bold", fontSize: 12 }}>{label}</button>
))}
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
<div style={{ background: "#E3F2FD", padding: 12, borderRadius: 12 }}>
<small>{T.adminTotalOrders}</small>
<div style={{ fontSize: 20, fontWeight: "bold", color: "#0D47A1" }}>{orders.length}</div>
</div>
<div style={{ background: "#FFF8E1", padding: 12, borderRadius: 12 }}>
<small>{T.adminPending}</small>
<div style={{ fontSize: 20, fontWeight: "bold", color: "#8D4B00" }}>{orders.filter((o:any) => o.status === "Pending").length}</div>
</div>
<div style={{ background: "#E0F7FA", padding: 12, borderRadius: 12 }}>
<small>Approved</small>
<div style={{ fontSize: 20, fontWeight: "bold", color: "#00695C" }}>{approvedCount}</div>
</div>
<div style={{ background: "#FFF3E0", padding: 12, borderRadius: 12 }}>
<small>Total Card Amount</small>
<div style={{ fontSize: 20, fontWeight: "bold", color: "#E65100" }}>Rs.{totalCardAmount}</div>
</div>
<div style={{ background: "#FFEBEE", padding: 12, borderRadius: 12 }}>
<small>{T.adminRejected}</small>
<div style={{ fontSize: 20, fontWeight: "bold", color: "#C62828" }}>{orders.filter((o:any) => o.status === "Rejected").length}</div>
</div>
<div style={{ background: "#E8F5E9", padding: 12, borderRadius: 12 }}>
<small>{T.adminWithdrawReq}</small>
<div style={{ fontSize: 20, fontWeight: "bold", color: "#1B5E20" }}>{withdraws.length}</div>
</div>
<div style={{ background: "#F3E5F5", padding: 12, borderRadius: 12, gridColumn: "span 2", textAlign: "center" }}>
<small>{T.adminWithdrawPaid}</small>
<div style={{ fontSize: 22, fontWeight: "bold", color: "#7B2FF7" }}>Rs.{paidWithdrawn}</div>
</div>
</div>
{adminTab === "banners" && (
<div style={{ marginTop: 14, background: "#fff", padding: 14, borderRadius: 14 }}>
<b>{T.bannerUploadTitle}</b>
<p style={{ fontSize: 12, color: "#666" }}>{T.bannerUploadSub}</p>
{[0,1,2,3].map(i => (
<div key={i} style={{ marginTop: 10 }}>
<b style={{ fontSize: 12 }}>Banner {i + 1}</b>
<input type="file" accept="image/*" onChange={e => handleBannerUpload(i, e)} style={{ display: "block", marginTop: 4 }} />
{bannerPhotos[i] && (
<>
<img src={bannerPhotos[i]} style={{ width: "100%", borderRadius: 10, marginTop: 6 }} />
<button onClick={() => removeBannerPhoto(i)} style={{ marginTop: 6, background: "red", color: "#fff", border: "none", padding: "6px 12px", borderRadius: 20 }}>{T.bannerRemove}</button>
</>
)}
</div>
))}
</div>
)}
{adminTab === "stores" && (
<div style={{ marginTop: 14, background: "#fff", padding: 14, borderRadius: 14 }}>
<b>{T.storePhotoTitle}</b>
<p style={{ fontSize: 12, color: "#666" }}>{T.storePhotoSub}</p>
{stores.map((s, si) => (
<div key={si} style={{ marginTop: 10 }}>
<b style={{ fontSize: 12 }}>{s.name}</b>
<input type="file" accept="image/*" onChange={e => handleStoreUpload(si, e)} style={{ display: "block", marginTop: 4 }} />
{storePhotos[si] && (
<>
<img src={storePhotos[si]} style={{ width: "100%", borderRadius: 10, marginTop: 6 }} />
<button onClick={() => removeStorePhoto(si)} style={{ marginTop: 6, background: "red", color: "#fff", border: "none", padding: "6px 12px", borderRadius: 20 }}>{T.storePhotoRemove}</button>
</>
)}
</div>
))}
</div>
)}
{adminTab === "reviews" && (
<div style={{ marginTop: 14 }}>
<h3>{T.adminReviews}</h3>
{reviews.map((r:any, i:number) => (
<div key={i} style={{ background: "#fff", padding: 12, borderRadius: 12, marginBottom: 8 }}>
<b>{r.name} {"⭐".repeat(r.stars)}</b>
<div style={{ fontSize: 12 }}>{r.text}</div>
<div style={{ fontSize: 11, color: "#999" }}>{r.date}</div>
<button onClick={() => deleteReview(i)} disabled={busy} style={{ marginTop: 6, background: busy ? "#999" : "red", color: "#fff", border: "none", padding: "6px 12px", borderRadius: 20 }}>{busy ? "Wait..." : T.deleteBtn}</button>
</div>
))}
</div>
)}
{adminTab === "refer" && (
<div style={{ marginTop: 14, background: "#fff", padding: 14, borderRadius: 14 }}>
<b>Refer Card - Manual</b>
<p style={{ fontSize: 12, color: "#666" }}>Friend Order Approve ayyaka - Referrer ki ikkada nundi Card ivvu.</p>
<input value={referPhone} onChange={e => setReferPhone(e.target.value)} placeholder="Referrer Phone - 10 Digits" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 10, boxSizing: "border-box" }} />
<input value={referAmt} onChange={e => setReferAmt(e.target.value)} placeholder="Refer Card Amount - Ex: 20" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 10, boxSizing: "border-box" }} />
<input value={referFriendOrder} onChange={e => setReferFriendOrder(e.target.value)} placeholder="Friend Order ID - Ex: OD12345" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 10, boxSizing: "border-box" }} />
<button onClick={giveReferCard} disabled={busy} style={{ width: "100%", marginTop: 12, background: busy ? "#999" : "#7B2FF7", color: "#fff", padding: 13, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? T.submitting : "Refer Card Ivu"}</button>
</div>
)}
{adminTab === "cards" && (
<div style={{ marginTop: 14 }}>
<h3>All Cards - Admin Delete</h3>
<p style={{ fontSize: 12, color: "#666" }}>Total Cards: {cards.length} | Total Amount: Rs.{cards.reduce((s:number, c:any) => s + Number(c.amount || 0), 0)}</p>
{cards.map((c:any, i:number) => (
<div key={i} style={{ background: "#fff", padding: 12, borderRadius: 12, marginBottom: 8 }}>
<b>{c.store} - {c.orderId}</b>
<div style={{ fontSize: 12 }}>Amount: Rs.{c.amount} | Phone: {c.userPhone || c.phone} | Date: {c.date} | {c.scratched ? "Scratched" : "Not Scratched"}</div>
<button onClick={() => deleteCard(i)} disabled={busy} style={{ marginTop: 8, background: busy ? "#999" : "red", color: "#fff", border: "none", padding: "8px 14px", borderRadius: 20, fontWeight: "bold" }}>{busy ? "Wait..." : "Delete This Card"}</button>
</div>
))}
</div>
)}
{adminTab === "users" && (
<div style={{ marginTop: 14, background: "#fff", padding: 14, borderRadius: 14 }}>
<b>Users - Password Reset</b>
<input value={resetPhone} onChange={e => setResetPhone(e.target.value)} placeholder="User Phone - 10 Digits - Ex: 1234567890" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 10, boxSizing: "border-box" }} />
<input value={resetNewPass} onChange={e => setResetNewPass(e.target.value)} placeholder="Kottha Password - Min 4 Digits - Ex: 1234" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 10, boxSizing: "border-box" }} />
<button onClick={() => adminResetPass(resetPhone, resetNewPass)} disabled={busy} style={{ width: "100%", marginTop: 12, background: busy ? "#999" : "#DC2626", color: "#fff", padding: 13, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? T.submitting : "Password Reset Chey"}</button>
<button onClick={loadUsers} disabled={busy} style={{ width: "100%", marginTop: 10, background: "#0B3D2E", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? "Wait..." : "Users List Chudu"}</button>
{adminUsers.map((u:any, i:number) => (
<div key={i} style={{ background: "#FFF8EE", padding: 12, borderRadius: 12, marginTop: 10 }}>
<b>{u.name} - {u.phone}</b>
<div style={{ fontSize: 12 }}>UserID: {u.userId} | Pass: {u.pass} | Refer: {u.referredBy || "-"}</div>
<button onClick={() => { setResetPhone(u.phone); setResetNewPass("1234"); }} style={{ marginTop: 8, background: "#fff", border: "1px solid #ddd", padding: "6px 12px", borderRadius: 20 }}>1234 ga pettu</button>
</div>
))}
</div>
)}
{adminTab === "links" && (
<div style={{ marginTop: 14 }}>
<div style={{ background: "#fff", padding: 14, borderRadius: 14 }}>
<b>Store Links - Ikkada Marchuko!</b>
<p style={{ fontSize: 12, color: "#666" }}>ExtraPe nundi kottha link vasthe - ikkada paste chesi Save kottu!</p>
{stores.map((s, si) => (
<div key={si} style={{ marginTop: 10 }}>
<b style={{ fontSize: 13 }}>{s.name} Link:</b>
<input value={storeLinks[si] || ""} onChange={e => { const nl = [...storeLinks]; nl[si] = e.target.value; setStoreLinks(nl); }} placeholder={s.name + " ExtraPe Link"} style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 4, boxSizing: "border-box" }} />
</div>
))}
<button onClick={saveStoreLinks} disabled={busy} style={{ width: "100%", marginTop: 14, background: busy ? "#999" : "#0B3D2E", color: "#fff", padding: 13, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? "Saving..." : "Save Links"}</button>
</div>
<div style={{ background: "#FFF7ED", padding: 14, borderRadius: 14, marginTop: 14, border: "1px solid #FFD9B0" }}>
<b>Meesho - 10 Products - Admin Edit</b>
<p style={{ fontSize: 12, color: "#666" }}>Photo + Link + Name - Ikkada marchu!</p>
{meeshoProducts.map((p:any, i:number) => (
<div key={i} style={{ background: "#fff", padding: 12, borderRadius: 12, marginTop: 10 }}>
<b>Product {i + 1}</b>
<input value={p.name} onChange={e => { const n = [...meeshoProducts]; n[i].name = e.target.value; setMeeshoProducts(n); }} placeholder="Product Name - Ex: Saree - Rs.299" style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #ddd", marginTop: 6, boxSizing: "border-box" }} />
<input value={p.link} onChange={e => { const n = [...meeshoProducts]; n[i].link = e.target.value; setMeeshoProducts(n); }} placeholder="Meesho ExtraPe Link" style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #ddd", marginTop: 6, boxSizing: "border-box" }} />
<input type="file" accept="image/*" onChange={e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const n = [...meeshoProducts]; n[i].img = r.result; setMeeshoProducts(n); }; r.readAsDataURL(f); }} style={{ marginTop: 6 }} />
{p.img && <img src={p.img} style={{ width: "100%", height: 90, objectFit: "cover", borderRadius: 10, marginTop: 6 }} />}
</div>
))}
<button onClick={async () => { await set(ref(db, "meesho_products"), meeshoProducts); alert("Meesho 10 Products Save Ayyayi!"); }} style={{ width: "100%", marginTop: 12, background: "#570D57", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>Save Meesho Products</button>
</div>
</div>
)}
{adminTab === "orders" && (
<div style={{ marginTop: 14 }}>
<p>{T.adminOrders} {orders.length}</p>
<div style={{ display: "flex", gap: 6, marginTop: 8 }}>
{["All","Pending","Approved","Rejected"].map(f => (
<button key={f} onClick={() => setAdminOrderFilter(f)} style={{ flex: 1, padding: 8, borderRadius: 20, border: "none", background: adminOrderFilter === f ? "#FF6B00" : "#fff", color: adminOrderFilter === f ? "#fff" : "#333", fontWeight: "bold", fontSize: 12 }}>{f}</button>
))}
</div>
{orders.filter((o:any) => adminOrderFilter === "All" ? true : o.status === adminOrderFilter).map((o:any) => {
const i = orders.indexOf(o);
return (
<div key={i} style={{ background: "#fff", padding: 12, borderRadius: 12, marginBottom: 10, marginTop: 10 }}>
<b>{o.store} - {o.orderId}</b>
<div style={{ fontSize: 12 }}>Name: {o.userName || o.submitName} | Phone: {o.userPhone} | UserID: {o.userId || ("PV" + o.userPhone)} | Amount: Rs.{o.amount} | Status: {o.status} {o.reward ? "Card Rs." + o.reward : ""} {o.rejectReason ? "Reason: " + o.rejectReason : ""} | {o.date}</div>
{o.billPhoto && <img src={o.billPhoto} onClick={() => setZoomPhoto(o.billPhoto)} style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 10, marginTop: 8, cursor: "pointer", border: "1px solid #ddd" }} />}
<div style={{ marginTop: 8 }}>
{o.status === "Pending" && (
<>
<input type="number" placeholder="Card Amount - Nuvve Kottu Rs." value={approveAmt[i] || ""} onChange={e => setApproveAmt({...approveAmt, [i]: e.target.value})} style={{ padding: 10, width: 180, marginRight: 6, borderRadius: 8, border: "1px solid #ddd" }} />
<button onClick={() => approve(i)} disabled={busy} style={{ background: busy ? "#999" : "green", color: "#fff", border: "none", padding: "10px 14px", borderRadius: 8 }}>{busy ? "Wait..." : T.adminApprove}</button>
<button onClick={() => reject(i)} disabled={busy} style={{ background: busy ? "#999" : "red", color: "#fff", border: "none", padding: "10px 14px", borderRadius: 8, marginLeft: 6 }}>{busy ? "Wait..." : T.adminReject}</button>
</>
)}
<button onClick={() => deleteOrder(i)} disabled={busy} style={{ marginLeft: 6 }}>{busy ? "Wait..." : T.adminDeleteOrder}</button>
</div>
</div>
);
})}
</div>
)}
{adminTab === "withdraw" && (
<div style={{ marginTop: 14 }}>
<div style={{ background: "#FFF7ED", padding: 14, borderRadius: 14, border: "1px solid #FFD9B0" }}>
<b>Withdraw Limit Setting - Ippudu: Rs.{minWithdraw}</b>
<p style={{ fontSize: 12, color: "#666" }}>Ikkada marchithe - App motham lo auto marchipothundi!</p>
<input value={newMinWithdraw} onChange={e => setNewMinWithdraw(e.target.value)} placeholder="Kottha Limit - Ex: 100 / 200" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 8, boxSizing: "border-box" }} />
<button onClick={async () => { const v = Number(newMinWithdraw); if (!v || v < 10) { alert("Correct Limit Kottu!"); return; } setMinWithdraw(v); setNewMinWithdraw(String(v)); try { await set(ref(db, "settings/minWithdraw"), v); } catch (e) {} alert("Withdraw Limit - Rs." + v + " ki marchipoyindhi!"); }} disabled={busy} style={{ width: "100%", marginTop: 10, background: "#0B3D2E", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>Limit Save Chey</button>
</div>
<h3 style={{ marginTop: 14 }}>{T.adminWithdrawTitle}</h3>
{withdraws.map((w:any, i:number) => (
<div key={i} style={{ background: "#fff", padding: 12, borderRadius: 12, marginBottom: 8 }}>
<b>Rs.{w.amount} - {w.upi}</b>
<div style={{ fontSize: 12 }}>Name: {w.name} | Phone: {w.phone} | UserID: {w.userId && w.userId !== "PVundefined" ? w.userId : (w.phone ? "PV" + w.phone : "Old User")} | {w.date} | Status: {w.status}</div>
<button onClick={() => approveWithdraw(i)} disabled={busy} style={{ background: busy ? "#999" : "green", color: "#fff", border: "none", padding: "8px 12px", borderRadius: 8, marginTop: 6 }}>{busy ? "Wait..." : T.adminPaid}</button>
<button onClick={() => rejectWithdraw(i)} disabled={busy} style={{ background: busy ? "#999" : "red", color: "#fff", border: "none", padding: "8px 12px", borderRadius: 8, marginLeft: 6 }}>{busy ? "Wait..." : T.adminReject}</button>
<button onClick={() => deleteWithdraw(i)} disabled={busy} style={{ marginLeft: 6 }}>{busy ? "Wait..." : T.adminDeleteWithdraw}</button>
</div>
))}
</div>
)}
</div>
)}
</div>
)}
{zoomPhoto && (
<div onClick={() => setZoomPhoto("")} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999, padding: 16 }}>
<div>
<img src={zoomPhoto} style={{ width: "100%", maxWidth: 400, borderRadius: 12 }} />
<button onClick={() => setZoomPhoto("")} style={{ width: "100%", marginTop: 10, padding: 12, background: "#fff", border: "none", borderRadius: 30, fontWeight: "bold" }}>Close</button>
</div>
</div>
)}
<div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "#fff", borderTop: "1px solid #eee", display: "flex", justifyContent: "space-around", padding: "10px 0", zIndex: 10 }}>
{[["home","🏠",T.home],["submit","📝",T.submit],["wallet","💰",T.wallet],["info","ℹ️",T.info],["profile","👤",T.profile]].map(([k,ic,lb]:any) => (
<button key={k} onClick={() => setTab(k)} style={{ border: "none", background: "none", fontWeight: tab === k ? "bold" : "normal", color: tab === k ? "#FF6B00" : "#333", fontSize: 12 }}>{ic}<br />{lb}</button>
))}
</div>
</div>
);
}
LANGS.en = { ...LANGS.te, welcome:"Your Favorite Stores!", welcomeBackSub:"Welcome back to Paisa Vasool!", bannerTitle:"Order in Store! Win Scratch Card!", bannerSub:"After Order Verification + Return Time - Card Will Unlock!", partner:"Partner Stores", loginTitle:"Shop - Scratch - Win Money!", loginReg:"Register", loginLog:"Login" };export default function Home() {
const [tab, setTab] = useState("home");
const [photo, setPhoto] = useState("");
const [name, setName] = useState("");
const [phone, setPhone] = useState("");
const [pass, setPass] = useState("");
const [newPass, setNewPass] = useState("");
const [showForgot, setShowForgot] = useState(false);
const [loggedIn, setLoggedIn] = useState(false);
const [store, setStore] = useState("Flipkart");
const [orderId, setOrderId] = useState("");
const [amount, setAmount] = useState("");
const [upi, setUpi] = useState("");
const [submitName, setSubmitName] = useState("");
const [showWithdrawForm, setShowWithdrawForm] = useState(false);
const [orders, setOrders] = useState<any[]>([]);
const [cards, setCards] = useState<any[]>([]);
const [selectedStore, setSelectedStore] = useState<any>(null);
const [msg, setMsg] = useState("");
const [adminPass, setAdminPass] = useState("");
const [isAdmin, setIsAdmin] = useState(false);
const [approveAmt, setApproveAmt] = useState<any>({});
const [logoTap, setLogoTap] = useState(0);
const [trackId, setTrackId] = useState("");
const [trackResult, setTrackResult] = useState<any>(null);
const [withdraws, setWithdraws] = useState<any[]>([]);
const [withdrawAmt, setWithdrawAmt] = useState("");
const [orderPhoto, setOrderPhoto] = useState("");
const [liveCount, setLiveCount] = useState(1);
const [bannerIdx, setBannerIdx] = useState(0);
const [adminTab, setAdminTab] = useState("banners");
const [lang, setLang] = useState("te");
const [authMode, setAuthMode] = useState("login");
const [reviews, setReviews] = useState<any[]>(DEFAULT_REVIEWS);
const [reviewText, setReviewText] = useState("");
const [reviewStars, setReviewStars] = useState(5);
const [bannerPhotos, setBannerPhotos] = useState<any[]>(["", "", "", ""]);
const [storePhotos, setStorePhotos] = useState<any[]>(["", "", "", "", "", "", "", ""]);
const [orderFilter, setOrderFilter] = useState("All");
const [walletTab, setWalletTab] = useState("cards");
const [zoomPhoto, setZoomPhoto] = useState("");
const [adminOrderFilter, setAdminOrderFilter] = useState("All");
const [referInput, setReferInput] = useState("");
const [referPhone, setReferPhone] = useState("");
const [referAmt, setReferAmt] = useState("");
const [referFriendOrder, setReferFriendOrder] = useState("");
const [busy, setBusy] = useState(false);
const [submitSuccess, setSubmitSuccess] = useState(false);
const [adminUsers, setAdminUsers] = useState<any[]>([]);
const [resetPhone, setResetPhone] = useState("");
const [resetNewPass, setResetNewPass] = useState("");
const [minWithdraw, setMinWithdraw] = useState(100);
const [newMinWithdraw, setNewMinWithdraw] = useState("100");
const [meeshoProducts, setMeeshoProducts] = useState<any[]>([
{name:"Product 1 - Rs.299", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400", link:"https://www.meesho.com"},
{name:"Product 2 - Rs.299", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400", link:"https://www.meesho.com"},
{name:"Product 3 - Rs.299", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400", link:"https://www.meesho.com"},
{name:"Product 4 - Rs.299", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400", link:"https://www.meesho.com"},
{name:"Product 5 - Rs.299", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400", link:"https://www.meesho.com"},
{name:"Product 6 - Rs.299", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400", link:"https://www.meesho.com"},
{name:"Product 7 - Rs.299", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400", link:"https://www.meesho.com"},
{name:"Product 8 - Rs.299", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400", link:"https://www.meesho.com"},
{name:"Product 9 - Rs.299", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400", link:"https://www.meesho.com"},
{name:"Product 10 - Rs.299", img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400", link:"https://www.meesho.com"}
]);
const [storeLinks, setStoreLinks] = useState<any[]>(["https://fkrt.co/SeZ6Lm","https://myntr.in/H4Rfdz","https://ajiio.co/icbL2b","https://bilty.co/vA4QYt","https://bilty.co/NsoDnr","https://bilty.co/yyNx1Z","https://bilty.co/LJh3G9","https://www.meesho.com"]);
const T = LANGS[lang] || LANGS.te;
const BANNERS = [
{t:"Flipkart Big Sale - Live!", s:"Shop Chey - Rs.5 to Rs.500 Scratch Card!", bg:"linear-gradient(90deg,#FF6B00,#FF9800)"},
{t:"Myntra Fashion Fest", s:"Fashion + Scratch Card = Double Benefit!", bg:"linear-gradient(90deg,#E91E63,#FF6B00)"},
{t:"JioMart Grocery Offer", s:"Monthly Groceries Meedha Kuda Card!", bg:"linear-gradient(90deg,#0B3D2E,#22c55e)"},
{t:"Agoda Travel Deal", s:"Hotel Book Chey - Trip + Scratch Card!", bg:"linear-gradient(90deg,#7B2FF7,#0B3D2E)"}
];
const isAdminPhone = phone === ADMIN_PHONE;
const isAdminUser = isAdmin || isAdminPhone;
const referCode = "PV" + (phone ? phone.slice(-4) : "0000");
const userId = phone ? "PV" + phone : "PV0000000000";
const myOrders = isAdminUser ? orders : orders.filter((o:any) => (o.userPhone || "") === (phone || "") && phone !== "");
const myCards = isAdminUser ? cards : cards.filter((c:any) => !c.phone || (c.phone || "") === (phone || "") || (c.userPhone || "") === (phone || ""));
const myWithdraws = isAdminUser ? withdraws : withdraws.filter((w:any) => (w.phone || "") === (phone || ""));
const getStoreImg = (idx:number) => storePhotos[idx] || stores[idx].img;
const getStoreLink = (idx:number) => storeLinks[idx] || stores[idx].link;
useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 3000); return () => clearTimeout(t); }, [msg]);
useEffect(() => { const id = setInterval(() => setBannerIdx((p) => (p + 1) % 4), 4000); return () => clearInterval(id); }, []);
useEffect(() => {
setPhoto(localStorage.getItem("pv_photo") || "");
setName(localStorage.getItem("pv_name") || "");
setPhone(localStorage.getItem("pv_phone") || "");
if (localStorage.getItem("pv_login") === "yes") setLoggedIn(true);
setOrders(JSON.parse(localStorage.getItem("pv_orders") || "[]"));
setCards(JSON.parse(localStorage.getItem("pv_cards") || "[]"));
setWithdraws(JSON.parse(localStorage.getItem("pv_withdraws") || "[]"));
const sb = JSON.parse(localStorage.getItem("pv_banner_photos") || "[]");
if (sb.length === 4) setBannerPhotos(sb);
const ss = JSON.parse(localStorage.getItem("pv_store_photos") || "[]");
if (ss.length === 8) setStorePhotos(ss);
const sr = JSON.parse(localStorage.getItem("pv_reviews") || "[]");
if (sr.length > 0) setReviews(sr);
const savedLang = localStorage.getItem("pv_lang");
if (savedLang) setLang(savedLang);
import("firebase/database").then(({ onValue }) => {
onValue(ref(db, "orders"), (snap) => {
const val = snap.val();
if (val) {
const list = Object.entries(val).map(([k,v]:any) => ({...v, _key:k}));
const seen:any = {};
const uniq = list.filter((o:any) => { if (seen[o.orderId?.toLowerCase()]) return false; seen[o.orderId?.toLowerCase()] = true; return true; });
setOrders(uniq as any[]);
}
});
onValue(ref(db, "settings/minWithdraw"), (snap) => {
const v = snap.val();
if (v) { setMinWithdraw(Number(v)); setNewMinWithdraw(String(v)); }
});
onValue(ref(db, "meesho_products"), (snap) => {
const v = snap.val();
if (v && Array.isArray(v) && v.length === 10) setMeeshoProducts(v);
});
onValue(ref(db, "banner_photos"), (snap) => {
const val = snap.val();
if (val && Array.isArray(val) && val.length === 4) { setBannerPhotos(val); localStorage.setItem("pv_banner_photos", JSON.stringify(val)); }
});
onValue(ref(db, "store_photos"), (snap) => {
const val = snap.val();
if (val && Array.isArray(val) && val.length === 8) { setStorePhotos(val); localStorage.setItem("pv_store_photos", JSON.stringify(val)); }
});
onValue(ref(db, "store_links"), (snap) => {
const val = snap.val();
if (val && Array.isArray(val) && val.length === 8) { setStoreLinks(val); localStorage.setItem("pv_store_links", JSON.stringify(val)); }
});
onValue(ref(db, "reviews"), (snap) => {
const val = snap.val();
if (val) { const list:any[] = Object.entries(val).map(([k,v]:any) => ({...v, _key:k})); setReviews([...list.reverse(), ...DEFAULT_REVIEWS]); }
});
onValue(ref(db, "cards"), (snap) => {
const val = snap.val();
if (val) { const list = Object.entries(val).map(([k,v]:any) => ({...v, _key:k})); setCards(list as any[]); }
});
onValue(ref(db, "withdraws"), (snap) => {
const val = snap.val();
if (val) { const list = Object.entries(val).map(([k,v]:any) => ({...v, _key:k})); setWithdraws(list as any[]); }
});
});
}, []);
useEffect(() => {
let myRef:any = null;
import("firebase/database").then(({ onValue, push, onDisconnect }) => {
const pRef = push(ref(db, "live_users"));
myRef = pRef;
set(pRef, true);
onDisconnect(pRef).remove();
onValue(ref(db, "live_users"), (snap) => {
const val = snap.val();
setLiveCount(val ? Object.keys(val).length : 1);
});
});
return () => { if (myRef) import("firebase/database").then(({ remove }) => remove(myRef)); };
}, []);
const changeLang = (l:string) => { setLang(l); localStorage.setItem("pv_lang", l); };
const handlePhoto = (e:any) => {
const f = e.target.files[0];
if (!f) return;
const r = new FileReader();
r.onload = () => { const v = r.result as string; setPhoto(v); localStorage.setItem("pv_photo", v); };
r.readAsDataURL(f);
};
const handleOrderPhoto = (e:any) => {
const f = e.target.files[0];
if (!f) return;
const r = new FileReader();
r.onload = () => { setOrderPhoto(r.result as string); };
r.readAsDataURL(f);
};
const handleBannerUpload = (idx:number, e:any) => {
const f = e.target.files[0];
if (!f) return;
const r = new FileReader();
r.onload = async () => {
const v = r.result as string;
const nb = [...bannerPhotos];
nb[idx] = v;
setBannerPhotos(nb);
localStorage.setItem("pv_banner_photos", JSON.stringify(nb));
try { await set(ref(db, "banner_photos"), nb); } catch (err) {}
setMsg("Banner " + (idx + 1) + " Upload Ayyindhi!");
};
r.readAsDataURL(f);
};
const removeBannerPhoto = async (idx:number) => {
const nb = [...bannerPhotos];
nb[idx] = "";
setBannerPhotos(nb);
localStorage.setItem("pv_banner_photos", JSON.stringify(nb));
try { await set(ref(db, "banner_photos"), nb); } catch (e) {}
setMsg("Banner Removed!");
};
const handleStoreUpload = (idx:number, e:any) => {
const f = e.target.files[0];
if (!f) return;
const r = new FileReader();
r.onload = async () => {
const v = r.result as string;
const ns = [...storePhotos];
ns[idx] = v;
setStorePhotos(ns);
localStorage.setItem("pv_store_photos", JSON.stringify(ns));
try { await set(ref(db, "store_photos"), ns); } catch (err) {}
setMsg(stores[idx].name + " Photo Marchindhi!");
};
r.readAsDataURL(f);
};
const removeStorePhoto = async (idx:number) => {
const ns = [...storePhotos];
ns[idx] = "";
setStorePhotos(ns);
localStorage.setItem("pv_store_photos", JSON.stringify(ns));
try { await set(ref(db, "store_photos"), ns); } catch (e) {}
setMsg("Store Photo Removed!");
};
const saveStoreLinks = async () => {
if (busy) return;
if (!isAdminUser) { alert("Only Admin!"); return; }
setBusy(true);
try {
await set(ref(db, "store_links"), storeLinks);
localStorage.setItem("pv_store_links", JSON.stringify(storeLinks));
setMsg("Links Save Ayyayi!");
} catch (e) { alert("Save Avvaledhu!"); }
setTimeout(() => setBusy(false), 800);
};
const doRegister = async () => {
if (busy) return;
if (!name || phone.length < 10 || !pass) { alert("Name, Phone & Password Petti Mama!"); return; }
if (pass.length < 4) { alert("Password Min 4 Digits!"); return; }
setBusy(true);
try {
const snap = await get(ref(db, "users/" + phone));
if (snap.exists()) { alert("Already Register Ayyav! Login Chey!"); setAuthMode("login"); setBusy(false); return; }
await set(ref(db, "users/" + phone), { name: name.trim(), nameLower: name.trim().toLowerCase(), phone, pass, userId: "PV" + phone, referredBy: referInput.trim().toUpperCase() || "", createdAt: new Date().toISOString() });
} catch (e) {}
localStorage.setItem("pv_pass_" + phone, pass);
localStorage.setItem("pv_name", name);
localStorage.setItem("pv_phone", phone);
localStorage.setItem("pv_login", "yes");
setLoggedIn(true);
setMsg("Register Success!");
setTab("home");
setTimeout(() => setBusy(false), 1000);
};
const doLogin = async () => {
if (busy) return;
if (phone.length < 10 || !pass) { alert("Phone & Password Petti Mama!"); return; }
setBusy(true);
try {
const snap = await get(ref(db, "users/" + phone));
if (snap.exists()) {
const u = snap.val();
if (u.pass !== pass) { alert("Wrong Password!"); setBusy(false); return; }
setName(u.name || name);
localStorage.setItem("pv_name", u.name || name);
localStorage.setItem("pv_phone", phone);
localStorage.setItem("pv_login", "yes");
localStorage.setItem("pv_pass_" + phone, pass);
setLoggedIn(true);
setMsg("Login Success!");
setTab("home");
setTimeout(() => setBusy(false), 1000);
return;
}
} catch (e) {}
const saved = localStorage.getItem("pv_pass_" + phone);
if (saved) {
if (saved !== pass) { alert("Wrong Password!"); setBusy(false); return; }
localStorage.setItem("pv_name", name);
localStorage.setItem("pv_phone", phone);
localStorage.setItem("pv_login", "yes");
setLoggedIn(true);
setMsg("Login Success!");
setTab("home");
setTimeout(() => setBusy(false), 1000);
return;
}
setBusy(false);
alert("Register Avvaledhu! Register Chey!");
setAuthMode("register");
};
const doForgot = async () => {
if (busy) return;
if (!name || phone.length < 10 || !newPass) { alert("Name, Phone & New Password Petti!"); return; }
if (newPass.length < 4) { alert("New Password Min 4 Digits!"); return; }
setBusy(true);
try {
const snap = await get(ref(db, "users/" + phone));
if (snap.exists()) {
const u = snap.val();
if ((u.nameLower || u.name || "").toLowerCase().trim() !== name.trim().toLowerCase()) { alert("Name Match Avvaledhu!"); setBusy(false); return; }
await update(ref(db, "users/" + phone), { pass: newPass });
}
} catch (e) {}
localStorage.setItem("pv_pass_" + phone, newPass);
setPass(newPass);
setShowForgot(false);
setAuthMode("login");
setBusy(false);
alert("Password Marchindhi! Login Chey!");
};
const doLogout = () => {
localStorage.removeItem("pv_login");
setLoggedIn(false);
setPass("");
setTab("home");
setMsg("Logout Ayyav!");
setAuthMode("login");
};
const loadUsers = async () => {
if (busy) return;
setBusy(true);
try {
const snap = await get(ref(db, "users"));
if (snap.exists()) {
const val = snap.val();
const list = Object.entries(val).map(([ph, u]:any) => ({ phone: ph, ...u }));
setAdminUsers(list as any[]);
setMsg("Users Load Ayyaru - " + list.length);
} else { setAdminUsers([]); setMsg("Users Leru!"); }
} catch (e) { alert("Users Load Avvaledhu!"); }
setTimeout(() => setBusy(false), 800);
};
const adminResetPass = async (phoneToReset:string, newPassVal:string) => {
if (busy) return;
if (!phoneToReset || phoneToReset.length < 10) { alert("Phone - 10 Digits Petti Mama!"); return; }
if (!newPassVal || newPassVal.length < 4) { alert("New Password Min 4 Digits!"); return; }
if (!confirm(phoneToReset.slice(-10) + " ki Password " + newPassVal + " ga marchala?")) return;
setBusy(true);
try {
await update(ref(db, "users/" + phoneToReset.slice(-10)), { pass: newPassVal });
setMsg("Password Reset Ayyindhi! User - " + newPassVal + " tho Login avvochu!");
setResetPhone("");
setResetNewPass("");
} catch (e) { alert("Error - Firebase lo user ledhu!"); }
setTimeout(() => setBusy(false), 800);
};
const submitReview = async () => {
if (busy) return;
if (!reviewText.trim()) { alert("Review Raayi Mama!"); return; }
if (!name || !name.trim()) { alert("Login ayyi - Peru tho matrame Review rayochu!"); return; }
setBusy(true);
const r = { name: name.trim(), phone, text: reviewText.trim(), stars: reviewStars, date: new Date().toLocaleDateString() };
try {
const nr2 = push(ref(db, "reviews"));
await set(nr2, r);
(r as any)._key = nr2.key;
} catch (e) {}
const nr = [r, ...reviews];
setReviews(nr);
localStorage.setItem("pv_reviews", JSON.stringify(nr));
setReviewText("");
setReviewStars(5);
setMsg(T.reviewThanks);
setTimeout(() => setBusy(false), 1000);
};
const deleteReview = async (i:number) => {
if (busy) return;
if (!isAdminUser) { alert("Only Admin!"); return; }
if (!confirm("Delete Cheyala?")) return;
setBusy(true);
const r = reviews[i];
try { if (r._key) await remove(ref(db, "reviews/" + r._key)); } catch (e) {}
const nr = reviews.filter((_, idx) => idx !== i);
setReviews(nr);
localStorage.setItem("pv_reviews", JSON.stringify(nr));
setTimeout(() => setBusy(false), 500);
};
const deleteOrder = async (i:number) => {
if (busy) return;
if (!isAdminUser) { alert("Only Admin!"); return; }
if (!confirm("Delete Cheyala?")) return;
setBusy(true);
const o = orders[i];
try { if ((o as any)._key) await remove(ref(db, "orders/" + (o as any)._key)); } catch (e) {}
const no = orders.filter((_, idx) => idx !== i);
setOrders(no);
localStorage.setItem("pv_orders", JSON.stringify(no));
setTimeout(() => setBusy(false), 500);
};
const deleteCard = async (i:number) => {
if (busy) return;
if (!isAdminUser) { alert("Only Admin!"); return; }
const card:any = cards[i];
if (!confirm("Ee Card Delete Cheyala? Rs." + card.amount + " - " + card.orderId)) return;
setBusy(true);
try { if (card._key) await remove(ref(db, "cards/" + card._key)); } catch (e) {}
const nc = cards.filter((_, idx) => idx !== i);
setCards(nc);
localStorage.setItem("pv_cards", JSON.stringify(nc));
setMsg("Card Delete Ayyindhi!");
setTimeout(() => setBusy(false), 500);
};
const cancelOrder = async (o:any) => {
if (busy) return;
if (!confirm("Cancel cheyala mama?")) return;
setBusy(true);
try { if (o._key) await remove(ref(db, "orders/" + o._key)); } catch (e) {}
const no = orders.filter((x:any) => x.orderId !== o.orderId);
setOrders(no);
localStorage.setItem("pv_orders", JSON.stringify(no));
setMsg("Order Cancel Ayyindhi");
setTimeout(() => setBusy(false), 500);
};
const deleteWithdraw = (i:number) => {
if (busy) return;
if (!isAdminUser) { alert("Only Admin!"); return; }
if (!confirm("Delete Cheyala?")) return;
setBusy(true);
const nw = withdraws.filter((_, idx) => idx !== i);
setWithdraws(nw);
localStorage.setItem("pv_withdraws", JSON.stringify(nw));
setTimeout(() => setBusy(false), 500);
};
const doSubmit = () => {
if (busy) return;
if (!submitName || !submitName.trim()) { alert("Peru petti mama!"); return; }
if (!orderId || orderId.trim().length < 6) { alert("Correct Order ID - 6+ digits undali! Fake avvadu"); return; }
if (!amount || Number(amount) <= 0) { alert("Amount petti mama!"); return; }
if (!orderPhoto) { alert("Bill Photo COMPULSORY mama!"); return; }
const cleanId = orderId.trim().toLowerCase();
const dup = orders.find((o:any) => (o.orderId || "").trim().toLowerCase() === cleanId);
if (dup) { alert("Ee Order ID already submit ayindhi! Duplicate avvadu"); return; }
const dupPhoto = orders.find((o:any) => o.billPhoto && o.billPhoto === orderPhoto);
if (dupPhoto) { alert("Ee Bill Photo already vadaru!"); return; }
setBusy(true);
const n = { store, orderId: orderId.trim(), amount, upi: "", submitName: submitName.trim(), orderName: submitName.trim(), date: new Date().toLocaleDateString(), status: "Pending", userName: submitName.trim() || name || "Guest", userPhone: phone || "", userId: userId, billPhoto: orderPhoto || "", referBy: "" };
const no = [n, ...orders];
setOrders(no);
localStorage.setItem("pv_orders", JSON.stringify(no));
try { push(ref(db, "orders"), n); } catch (e) {}
setOrderId("");
setAmount("");
setSubmitName("");
setOrderPhoto("");
setSubmitSuccess(true);
setMsg(T.orderSubmitted);
setTimeout(() => { setSubmitSuccess(false); setBusy(false); setTab("wallet"); }, 2000);
};
const scratch = (i:number) => {
const c = [...cards];
c[i].scratched = true;
setCards(c);
localStorage.setItem("pv_cards", JSON.stringify(c));
try {
const card:any = c[i];
if (card._key) update(ref(db, "cards/" + card._key), { scratched: true });
} catch (e) {}
};
const total = myCards.filter((c:any) => c.scratched).reduce((s:any, c:any) => s + Number(c.amount || 0), 0);
const paidWithdrawn = myWithdraws.filter((w:any) => w.status === "Paid").reduce((s:number, w:any) => s + Number(w.amount || 0), 0);
const withdrawable = Math.max(0, total - paidWithdrawn);
const isWithdrawReady = withdrawable >= minWithdraw;
const totalCardAmount = orders.filter((o:any) => o.status === "Approved").reduce((s:number, o:any) => s + Number(o.reward || 0), 0);
const approvedCount = orders.filter((o:any) => o.status === "Approved").length;
const pendingCardsCount = myCards.filter((c:any) => !c.scratched).length;
const pendingOrdersCount = myOrders.filter((o:any) => o.status === "Pending").length;
const doAdmin = () => {
if (busy) return;
if (adminPass === "1234") { setIsAdmin(true); setMsg("Admin Login Success!"); } else alert("Wrong Password!");
};
const approve = async (i:number) => {
if (busy) return;
if (!isAdminUser) { alert("Only Admin"); return; }
if (orders[i].status !== "Pending") { alert("Already Approved/Rejected!"); return; }
const amt = approveAmt[i] || "";
if (!amt || Number(amt) <= 0) { alert("Admin - Card Amount kottu!"); return; }
setBusy(true);
const no = [...orders];
no[i].status = "Approved";
no[i].reward = amt;
setOrders(no);
localStorage.setItem("pv_orders", JSON.stringify(no));
try {
if ((no[i] as any)._key) await update(ref(db, "orders/" + (no[i] as any)._key), { status: "Approved", reward: amt });
} catch (e) {}
const nc = [{ amount: Number(amt), store: no[i].store, orderId: no[i].orderId, date: new Date().toLocaleDateString(), scratched: false, phone: no[i].userPhone || no[i].phone || "", userPhone: no[i].userPhone || "", userId: no[i].userId || ("PV" + (no[i].userPhone || "")) }, ...cards];
setCards(nc);
localStorage.setItem("pv_cards", JSON.stringify(nc));
try { push(ref(db, "cards"), nc[0]); } catch (e) {}
setMsg("Approved! Rs." + amt + " Card Vellindhi!");
setTimeout(() => setBusy(false), 1500);
};
const reject = async (i:number) => {
if (busy) return;
if (!isAdminUser) { alert("Only Admin"); return; }
const reason = prompt("Reject Reason", "Fake / Wrong Order");
if (reason === null) return;
setBusy(true);
const no = [...orders];
no[i].status = "Rejected";
no[i].rejectReason = reason;
setOrders(no);
localStorage.setItem("pv_orders", JSON.stringify(no));
try {
if ((no[i] as any)._key) await update(ref(db, "orders/" + (no[i] as any)._key), { status: "Rejected", rejectReason: reason });
} catch (e) {}
setTimeout(() => setBusy(false), 1000);
};
const giveReferCard = async () => {
if (busy) return;
if (!isAdminUser) { alert("Only Admin"); return; }
if (!referPhone || referPhone.length < 10) { alert("Referrer Phone - 10 Digits Petti Mama!"); return; }
if (!referAmt || Number(referAmt) <= 0) { alert("Refer Card Amount Kottu!"); return; }
setBusy(true);
const cleanPhone = referPhone.slice(-10);
const dup = cards.find((c:any) => c.referFrom === (referFriendOrder || "MANUAL") && c.userPhone === cleanPhone && referFriendOrder);
if (dup) { alert("Ee Friend Order ki already Refer Card ichav!"); setBusy(false); return; }
const rc = { amount: Number(referAmt), store: "Refer Earn", orderId: referFriendOrder ? "REF-" + referFriendOrder : "REF-MANUAL-" + Date.now(), date: new Date().toLocaleDateString(), scratched: false, phone: cleanPhone, userPhone: cleanPhone, userId: "PV" + cleanPhone, referFrom: referFriendOrder || "MANUAL" };
const nc = [rc, ...cards];
setCards(nc);
localStorage.setItem("pv_cards", JSON.stringify(nc));
try { push(ref(db, "cards"), rc); } catch (e) {}
setReferPhone("");
setReferAmt("");
setReferFriendOrder("");
setMsg("Refer Card Ichav! Rs." + referAmt + " - Phone: " + cleanPhone);
setTimeout(() => setBusy(false), 1500);
};
const approveWithdraw = (i:number) => {
if (busy) return;
if (!isAdminUser) { alert("Only Admin"); return; }
setBusy(true);
const nw = [...withdraws];
nw[i].status = "Paid";
setWithdraws(nw);
localStorage.setItem("pv_withdraws", JSON.stringify(nw));
setMsg("Withdraw Paid!");
setTimeout(() => setBusy(false), 1000);
};
const rejectWithdraw = (i:number) => {
if (busy) return;
if (!isAdminUser) { alert("Only Admin"); return; }
setBusy(true);
const nw = [...withdraws];
nw[i].status = "Rejected";
setWithdraws(nw);
localStorage.setItem("pv_withdraws", JSON.stringify(nw));
setTimeout(() => setBusy(false), 1000);
};
const requestWithdraw = () => {
if (busy) return;
const amt = Number(withdrawAmt || withdrawable);
if (!amt || amt <= 0) { alert("Amount Ledhu!"); return; }
if (withdrawable < minWithdraw) { alert("Rs." + minWithdraw + " ayyaka matrame Withdraw! Ippudu Rs." + withdrawable); return; }
if (amt < minWithdraw) { alert("Min Withdraw Rs." + minWithdraw + "!"); return; }
if (amt > withdrawable) { alert("Ekkuva Aduguthunnav!"); return; }
if (!upi || !upi.trim()) { alert("UPI ID (or) Phone Petti Mama!"); return; }
setBusy(true);
const nw = [{ amount: amt, name: name || submitName || "Guest", phone: phone || "", userId: userId, upi: upi.trim(), date: new Date().toLocaleDateString(), status: "Pending" }, ...withdraws];
setWithdraws(nw);
localStorage.setItem("pv_withdraws", JSON.stringify(nw));
try { push(ref(db, "withdraws"), nw[0]); } catch (e) {}
setWithdrawAmt("");
setUpi("");
setShowWithdrawForm(false);
setMsg("Withdraw Request Sent!");
setTimeout(() => setBusy(false), 1500);
};
const onLogoTap = () => {
const n = logoTap + 1;
setLogoTap(n);
if (n >= 5) { setLogoTap(0); setTab("admin"); setMsg("Secret Admin Open Aindhi!"); }
};
const doTrack = () => {
const f = myOrders.find((o:any) => o.orderId.toLowerCase() === trackId.toLowerCase());
if (!f) { setTrackResult({ notFound: true }); return; }
setTrackResult(f);
};
const copyRefer = () => {
const text = "Paisa Vasool lo Shop Chey - Scratch Card Geluchuko! Naa Refer Code: " + referCode + " App Link: " + window.location.href;
window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
};
const shareApp = () => {
const text = "Paisa Vasool - Shop Chey, Scratch Chey, Money Geluchuko! App Link: " + window.location.href;
window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
};if (!loggedIn) return (
<div style={{ maxWidth: 430, margin: "0 auto", minHeight: "100vh", background: "#FFF8EE", padding: 20, fontFamily: "sans-serif", boxSizing: "border-box" }}>
<div style={{ textAlign: "center", marginTop: 30 }}>
<div style={{ width: 60, height: 60, background: "linear-gradient(135deg,#FF6B00,#22c55e)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: "bold", color: "#fff", margin: "0 auto" }}>Rs.</div>
<h1 style={{ color: "#0B3D2E", margin: "10px 0 4px" }}>Paisa Vasool</h1>
<p style={{ color: "#666", fontSize: 13, margin: 0 }}>{T.loginTitle}</p>
</div>
<div style={{ background: "#fff", padding: 20, borderRadius: 16, marginTop: 20 }}>
<div style={{ display: "flex", background: "#f1f1f1", borderRadius: 30, padding: 4 }}>
<button onClick={() => { setAuthMode("login"); setShowForgot(false); }} style={{ flex: 1, padding: 10, border: "none", borderRadius: 30, background: authMode === "login" ? "#0B3D2E" : "transparent", color: authMode === "login" ? "#fff" : "#333", fontWeight: "bold" }}>Login</button>
<button onClick={() => { setAuthMode("register"); setShowForgot(false); }} style={{ flex: 1, padding: 10, border: "none", borderRadius: 30, background: authMode === "register" ? "#FF6B00" : "transparent", color: authMode === "register" ? "#fff" : "#333", fontWeight: "bold" }}>Register</button>
</div>
{authMode === "register" && <input value={name} onChange={e => setName(e.target.value)} placeholder="First Name - Ex: Rajesh" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 14, border: "1px solid #ddd", boxSizing: "border-box" }} />}
<input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone Number - 10 Digits" type="tel" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, border: "1px solid #ddd", boxSizing: "border-box" }} />
{!showForgot && <input value={pass} onChange={e => setPass(e.target.value)} placeholder={authMode === "register" ? "Set Password - Min 4 Digits" : "Password"} type="password" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, border: "1px solid #ddd", boxSizing: "border-box" }} />}
{authMode === "register" && !showForgot && <input value={referInput} onChange={e => setReferInput(e.target.value)} placeholder="Refer Code (Optional) - Ex: PV1234" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, border: "1px solid #ddd", boxSizing: "border-box" }} />}
{showForgot && (
<>
<input value={name} onChange={e => setName(e.target.value)} placeholder="Name" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, border: "1px solid #ddd", boxSizing: "border-box" }} />
<input value={newPass} onChange={e => setNewPass(e.target.value)} placeholder="New Password" type="password" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, border: "1px solid #ddd", boxSizing: "border-box" }} />
<button onClick={doForgot} disabled={busy} style={{ width: "100%", padding: 12, marginTop: 12, background: busy ? "#999" : "#FF9800", color: "#fff", border: "none", borderRadius: 12, fontWeight: "bold" }}>{busy ? T.submitting : T.loginResetBtn}</button>
<button onClick={() => setShowForgot(false)} style={{ width: "100%", padding: 8, marginTop: 6, border: "none", background: "none", color: "#666" }}>{T.loginBack}</button>
</>
)}
{!showForgot && <button onClick={authMode === "register" ? doRegister : doLogin} disabled={busy} style={{ width: "100%", padding: 13, marginTop: 14, background: busy ? "#999" : authMode === "register" ? "#FF6B00" : "#0B3D2E", color: "#fff", border: "none", borderRadius: 12, fontWeight: "bold", fontSize: 16 }}>{busy ? T.submitting : authMode === "register" ? T.loginReg : T.loginLog}</button>}
{!showForgot && <button onClick={() => setShowForgot(true)} style={{ width: "100%", padding: 10, marginTop: 8, border: "none", background: "none", color: "#0B3D2E", fontWeight: "bold" }}>{T.loginForgot}</button>}
{msg && <p style={{ textAlign: "center", color: "#dc2626", fontSize: 13 }}>{msg}</p>}
</div>
</div>
);
if (selectedStore) return (
<div style={{ maxWidth: 430, margin: "0 auto", minHeight: "100vh", background: "#fff", paddingBottom: 40, fontFamily: "sans-serif" }}>
<div style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee" }}>
<button onClick={() => setSelectedStore(null)} style={{ border: "none", background: "none", fontSize: 16, fontWeight: "bold" }}>{T.allStores}</button>
<b style={{ color: "#FF6B00" }}>Paisa Vasool</b>
</div>
<div style={{ padding: 16 }}>
{selectedStore.name === "Meesho" && (
<div style={{ background: "#570D57", color: "#fff", padding: "10px 0", borderRadius: 12, overflow: "hidden", whiteSpace: "nowrap", marginBottom: 12 }}>
<div style={{ display: "inline-block", animation: "scrollLeft 10s linear infinite", fontWeight: "bold", fontSize: 14 }}>1 Order = 1 Scratch Card - Scratch Card ni Paisa Vasool App isthundi - Meesho Kadhu! Paisa Vasool App</div>
<style>{"@keyframes scrollLeft { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }"}</style>
</div>
)}
<div style={{ display: "flex", gap: 14, alignItems: "center" }}>
<div style={{ width: 56, height: 56, background: selectedStore.btn, color: "#fff", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: "bold", flexShrink: 0 }}>{selectedStore.name[0]}</div>
<div>
<div style={{ fontSize: 10, letterSpacing: 2, color: "#888", fontWeight: "bold" }}>{T.storePartner}</div>
<h1 style={{ margin: 0, fontSize: 32, lineHeight: 1.1 }}>{selectedStore.name}</h1>
</div>
</div>
<p style={{ color: "#555", fontSize: 14, lineHeight: 1.6, marginTop: 14 }}>{selectedStore.desc}</p>
<div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", padding: 16, borderRadius: 16, marginTop: 12 }}>
<b style={{ fontSize: 15 }}>{T.storeCardTitle}</b>
<p style={{ fontSize: 13, color: "#555", margin: "4px 0 0" }}>{T.storeCardSub}</p>
</div>
<div style={{ background: "#FFFBEB", border: "1px solid #FDE68A", padding: 16, borderRadius: 16, marginTop: 12 }}>
<b style={{ fontSize: 14 }}>{T.storeTerms}</b>
<p style={{ fontSize: 13, color: "#555", margin: "6px 0 0" }}>{T.storeTerms1}<br />{T.storeTerms2}<br />{T.storeTerms3}</p>
</div>
<div style={{ background: "#FFF7ED", border: "1px solid #FFD9B0", padding: 16, borderRadius: 16, marginTop: 12 }}>
<b style={{ fontSize: 14 }}>{T.affRulesTitle}</b>
<p style={{ fontSize: 12, color: "#555", whiteSpace: "pre-line", margin: "6px 0 0" }}>{T.affRulesText}</p>
</div>
{selectedStore.name === "Meesho" ? (
<button onClick={() => document.getElementById("meesho10")?.scrollIntoView({ behavior: "smooth" })} style={{ width: "100%", marginTop: 16, background: "#570D57", color: "#fff", padding: 16, border: "none", borderRadius: 30, fontWeight: "bold", fontSize: 17 }}>Kindha 10 Products Chudu ↓</button>
) : (
<button onClick={() => window.open(getStoreLink(stores.indexOf(selectedStore)), "_blank")} style={{ width: "100%", marginTop: 16, background: selectedStore.btn, color: "#fff", padding: 16, border: "none", borderRadius: 30, fontWeight: "bold", fontSize: 17 }}>{T.storeShopBtn} {selectedStore.name}</button>
)}
{selectedStore.name === "Meesho" && (
<div id="meesho10" style={{ marginTop: 16 }}>
<div style={{ background: "#FFF3E0", border: "2px solid #FF6B00", padding: 12, borderRadius: 12, marginBottom: 12, textAlign: "center" }}>
<b style={{ fontSize: 14, color: "#E65100" }}>Only Ee 10 Products Link Nundi Matrame Card Vasthundi!</b>
<p style={{ fontSize: 12, color: "#555", margin: "6px 0 0" }}>Shop at Meesho Button Nundi Velthe Card Ravu! Kindha Unna 10 Products Lo Okati Click Chesi Order Cheyali - Appude Card Vasthundi!</p>
</div>
<h3>Meesho Top 10 Products</h3>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
{meeshoProducts.map((p:any, i:number) => (
<div key={i} style={{ background: "#fff", borderRadius: 14, overflow: "hidden", border: "1px solid #eee" }}>
<img src={p.img} style={{ width: "100%", height: 110, objectFit: "cover" }} />
<div style={{ padding: 10 }}>
<b style={{ fontSize: 13 }}>{p.name}</b>
<button onClick={() => window.open(p.link, "_blank")} style={{ width: "100%", marginTop: 8, background: "#570D57", color: "#fff", padding: 9, border: "none", borderRadius: 10, fontWeight: "bold" }}>Shop Now</button>
</div>
</div>
))}
</div>
</div>
)}
<p style={{ fontSize: 12, color: "#888", textAlign: "center", marginTop: 10 }}>{T.storeAff}<br />{T.storeBrand}<br />{T.storeDiscl}</p>
</div>
</div>
);
return (
<div style={{ maxWidth: 430, margin: "0 auto", minHeight: "100vh", background: "#FFF8EE", paddingBottom: 90, fontFamily: "sans-serif" }}>
<div style={{ background: "#0B3D2E", color: "#fff", padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center", borderRadius: "0 0 24px 24px" }}>
<div onClick={onLogoTap} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
<div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#FF6B00,#22c55e)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: "bold" }}>Rs.</div>
<b style={{ fontSize: 20 }}>Paisa Vasool</b>
</div>
<div style={{ display: "flex", alignItems: "center", gap: 8 }}>
<div onClick={() => { const next = lang === "te" ? "hi" : lang === "hi" ? "en" : "te"; changeLang(next); }} style={{ width: 40, height: 40, background: "#fff", color: "#0B3D2E", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: "bold", cursor: "pointer" }}>{lang === "te" ? "Tel" : lang === "hi" ? "Hin" : "Eng"}</div>
<div onClick={() => setTab("profile")}>
{photo ? <img src={photo} style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover" }} /> : <div style={{ width: 40, height: 40, background: "rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>👤</div>}
</div>
</div>
</div>
{msg && <div style={{ background: "#D1FAE5", padding: 10, margin: 12, borderRadius: 12, fontSize: 13, textAlign: "center" }}>{msg} <span onClick={() => setMsg("")}>X</span></div>}
{tab === "home" && (
<div style={{ padding: 16 }}>
<div style={{ background: "#fff", padding: 14, borderRadius: 14, border: "1px solid #eee" }}>
<div style={{ fontSize: 18, fontWeight: "bold", color: "#0B3D2E" }}>{T.welcomeBack}, {loggedIn ? name : "Guest"}!</div>
<div style={{ fontSize: 13, color: "#666", marginTop: 4 }}>{T.welcomeBackSub}</div>
<div style={{ fontSize: 13, color: "#666", marginTop: 2 }}>{T.welcome}</div>
</div>
<div style={{ marginTop: 12, borderRadius: 16, overflow: "hidden", position: "relative", background: BANNERS[bannerIdx].bg, color: "#fff", padding: 16, minHeight: 90 }}>
{bannerPhotos[bannerIdx] ? <img src={bannerPhotos[bannerIdx]} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} /> : null}
<div style={{ position: "relative" }}><b>{BANNERS[bannerIdx].t}</b><div style={{ fontSize: 13, marginTop: 6 }}>{BANNERS[bannerIdx].s}</div></div>
</div>
<div style={{ background: "linear-gradient(90deg,#FF6B00,#0B3D2E)", color: "#fff", padding: 16, borderRadius: 16, marginTop: 12 }}>
<b>{T.bannerTitle}</b>
<div style={{ fontSize: 13, marginTop: 6 }}>{T.bannerSub}</div>
</div>
<div style={{ display: "flex", gap: 10, marginTop: 12 }}>
<button onClick={() => setTab("track")} style={{ flex: 1, background: "#fff", border: "1px solid #eee", padding: 12, borderRadius: 12, fontWeight: "bold" }}>{T.track}</button>
<button onClick={() => setTab("refer")} style={{ flex: 1, background: "#fff", border: "1px solid #eee", padding: 12, borderRadius: 12, fontWeight: "bold" }}>{T.refer}</button>
</div>
<h2 style={{ marginTop: 20 }}>{T.partner}</h2>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
{stores.map((s, si) => (
<div key={s.name} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", border: "1px solid #eee" }}>
<img src={getStoreImg(si)} style={{ width: "100%", height: 130, objectFit: "cover" }} />
<div style={{ padding: 12 }}>
<b style={{ fontSize: 15 }}>{s.name}</b>
<p style={{ fontSize: 11, color: "#666" }}>1 Order = 1 Scratch Card. Win Rs.5 to Rs.500. Scratch Card ni Paisa Vasool App isthundi.</p>
<button onClick={() => setSelectedStore(s)} style={{ width: "100%", background: s.btn, color: "#fff", padding: 10, border: "none", borderRadius: 10, fontWeight: "bold" }}>{T.shopNow}</button>
</div>
</div>
))}
</div>
<div style={{ background: "#fff", padding: 14, borderRadius: 14, marginTop: 20, border: "1px solid #eee" }}>
<b style={{ fontSize: 13 }}>{T.affiliateTitle}</b>
<p style={{ fontSize: 11, color: "#666" }}>{T.affiliateText}</p>
</div>
<div style={{ background: "#FFF7ED", padding: 14, borderRadius: 14, marginTop: 12, border: "1px solid #FFD9B0" }}>
<b style={{ fontSize: 13 }}>{T.affRulesTitle}</b>
<p style={{ fontSize: 11, color: "#555", whiteSpace: "pre-line", margin: "6px 0 0" }}>{T.affRulesText}</p>
</div>
<div style={{ background: "#0B3D2E", color: "#fff", padding: 14, borderRadius: 14, marginTop: 12 }}>
<b>{T.how}</b>
<div style={{ fontSize: 12, marginTop: 6 }}>{T.how1}<br />{T.how2}<br />{T.how3}</div>
</div>
<div onClick={() => setTab("info")} style={{ background: "linear-gradient(135deg,#7B2FF7,#0B3D2E)", color: "#fff", padding: 16, borderRadius: 16, marginTop: 12, cursor: "pointer" }}>
<b style={{ fontSize: 15 }}>{T.partnerTitle}</b>
<p style={{ fontSize: 13, margin: "6px 0 0" }}>{T.partnerText}</p>
<div style={{ fontSize: 12, marginTop: 8, background: "#fff", color: "#0B3D2E", display: "inline-block", padding: "6px 14px", borderRadius: 20, fontWeight: "bold" }}>{T.partnerBtn}</div>
</div>
<div style={{ background: "#fff", padding: 14, borderRadius: 14, marginTop: 12 }}>
<h3 style={{ margin: 0 }}>{T.reviewTitle}</h3>
<p style={{ fontSize: 12, color: "#666" }}>{T.reviewSub}</p>
<div style={{ background: "#F1F5F9", padding: 12, borderRadius: 10, border: "1px solid #ddd" }}>
<div style={{ fontSize: 12, color: "#666" }}>{T.reviewLocked}</div>
<div style={{ fontSize: 15, fontWeight: "bold", color: "#0B3D2E" }}>{name || "Guest"}</div>
</div>
<textarea value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder={T.yourReview} style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #ddd", marginTop: 8, boxSizing: "border-box" }} />
<div style={{ display: "flex", gap: 6, marginTop: 6 }}>
{[1,2,3,4,5].map(s => <button key={s} onClick={() => setReviewStars(s)} style={{ border: "none", background: "none", fontSize: 22 }}>{s <= reviewStars ? "⭐" : "☆"}</button>)}
</div>
<button onClick={submitReview} disabled={busy} style={{ width: "100%", marginTop: 8, background: busy ? "#999" : "#0B3D2E", color: "#fff", padding: 11, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? T.submitting : T.submitReview}</button>
{reviews.slice(0,5).map((r:any, i:number) => (
<div key={i} style={{ borderTop: "1px solid #eee", padding: "10px 0" }}>
<b>{r.name} {"⭐".repeat(r.stars)}</b>
<div style={{ fontSize: 12, color: "#555" }}>{r.text}</div>
<div style={{ fontSize: 11, color: "#999" }}>{r.date}</div>
</div>
))}
</div>
</div>
)}
{tab === "track" && (
<div style={{ padding: 16 }}>
<h2>{T.trackTitle}</h2>
<p style={{ fontSize: 13, color: "#666" }}>{T.trackDesc}</p>
<input value={trackId} onChange={e => setTrackId(e.target.value)} placeholder="Order ID Petti" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} />
<button onClick={doTrack} style={{ width: "100%", marginTop: 12, background: "#0B3D2E", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{T.trackBtn}</button>
{trackResult && (trackResult.notFound ? <div style={{ background: "#fff", padding: 16, borderRadius: 14, marginTop: 14 }}>{T.trackNotFound}</div> : <div style={{ background: "#fff", padding: 16, borderRadius: 14, marginTop: 14 }}><b>{trackResult.store} - {trackResult.orderId}</b><div style={{ marginTop: 10 }}>{trackResult.status}</div></div>)}
<h3 style={{ marginTop: 20 }}>{T.trackAll}</h3>
{myOrders.map((o:any, i:number) => (
<div key={i} onClick={() => { setTrackId(o.orderId); setTrackResult(o); }} style={{ background: "#fff", padding: 12, borderRadius: 12, marginBottom: 8, cursor: "pointer" }}>
<b>{o.store} - {o.orderId}</b>
<div style={{ fontSize: 12 }}>{o.status} - {T.trackClick}</div>
</div>
))}
</div>
)}
{tab === "refer" && (
<div style={{ padding: 16, textAlign: "center" }}>
<div style={{ background: "linear-gradient(135deg,#0B3D2E,#FF6B00)", color: "#fff", padding: 20, borderRadius: 16 }}>
<h2 style={{ margin: 0 }}>{T.referTitle}</h2>
<p>{T.referSub}</p>
<div style={{ background: "#fff", color: "#000", padding: 14, borderRadius: 12, fontSize: 22, fontWeight: "bold", letterSpacing: 2 }}>{referCode}</div>
<p style={{ fontSize: 12 }}>{T.referCodeSub}</p>
</div>
<button onClick={copyRefer} style={{ width: "100%", marginTop: 14, background: "#25D366", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{T.copyShare}</button>
<div style={{ background: "#FFF7ED", padding: 14, borderRadius: 14, marginTop: 14, textAlign: "left", border: "1px solid #FFD9B0" }}>
<b>{T.referRulesTitle}</b>
<p style={{ fontSize: 13, lineHeight: 1.8, color: "#555", whiteSpace: "pre-line", margin: "6px 0 0" }}>{T.referRulesText}</p>
</div>
</div>
)}{tab === "wallet" && (
<div style={{ padding: 16 }}>
<div style={{ background: "#0B3D2E", color: "#fff", padding: 20, borderRadius: 16 }}>
<div>{T.balance}</div>
<div style={{ fontSize: 32, fontWeight: "bold" }}>Rs.{total}.00</div>
<div>{T.totalCards}: {myCards.length} | {T.totalOrders}: {myOrders.length} | Pending: {pendingOrdersCount}</div>
<div style={{ fontSize: 12, marginTop: 6 }}>Min Withdraw Rs.{minWithdraw}</div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
<div style={{ background: "#FFF8E1", padding: 14, borderRadius: 14, border: "1px dashed #FF9800" }}>
<small>{T.pending} - {pendingCardsCount} Cards</small>
<div style={{ fontSize: 22, fontWeight: "bold", color: "#8D4B00" }}>{pendingCardsCount > 0 ? "Locked" : "Rs.0.00"}</div>
<div style={{ fontSize: 11, color: "#666" }}>{pendingCardsCount > 0 ? T.comingSoon : T.pendingNoCard}</div>
</div>
<div style={{ background: "#E3F2FD", padding: 14, borderRadius: 14 }}>
<small>{T.confirmed}</small>
<div style={{ fontSize: 22, fontWeight: "bold", color: "#0D47A1" }}>Rs.{total}.00</div>
</div>
<div style={{ background: isWithdrawReady ? "#22c55e" : "#E8F5E9", padding: 14, borderRadius: 14 }}>
<small>{T.withdrawable} {isWithdrawReady ? "Ready!" : "Locked"}</small>
<div style={{ fontSize: 22, fontWeight: "bold" }}>Rs.{withdrawable}.00</div>
</div>
<div style={{ background: "#F5F5F5", padding: 14, borderRadius: 14 }}>
<small>{T.withdrawn}</small>
<div style={{ fontSize: 22, fontWeight: "bold" }}>Rs.{paidWithdrawn}.00</div>
</div>
</div>
{!isWithdrawReady && <div style={{ background: "#FFF7ED", border: "1px solid #FFD9B0", padding: 12, borderRadius: 12, marginTop: 12, fontSize: 13, textAlign: "center" }}>Rs.{minWithdraw} ayyaka matrame Withdraw - Ippudu Rs.{withdrawable} undhi. Inka Rs.{minWithdraw - withdrawable} kavali!</div>}
<button onClick={() => { if (!isWithdrawReady) { alert("Rs." + minWithdraw + " ayyaka matrame Withdraw!"); return; } setShowWithdrawForm(!showWithdrawForm); }} style={{ width: "100%", marginTop: 12, background: isWithdrawReady ? "#7B2FF7" : "#999", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{showWithdrawForm ? "Close" : T.withdrawBtn + " - Rs." + withdrawable}</button>
{showWithdrawForm && isWithdrawReady && (
<div style={{ background: "#fff", padding: 14, borderRadius: 14, marginTop: 10, border: "1px solid #eee" }}>
<b style={{ fontSize: 13 }}>UPI ID (or) Phone Number</b>
<input value={upi} onChange={e => setUpi(e.target.value)} placeholder="Ex: 1234567890 / 1234567890@okhdfc" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 8, boxSizing: "border-box" }} />
<input value={withdrawAmt} onChange={e => setWithdrawAmt(e.target.value)} placeholder={"Withdraw Amount - Min Rs." + minWithdraw + ", Max Rs." + withdrawable} style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} />
<button onClick={requestWithdraw} disabled={busy} style={{ width: "100%", marginTop: 10, background: busy ? "#999" : "#22c55e", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? T.submitting : "Confirm Withdraw"}</button>
</div>
)}
<div style={{ display: "flex", gap: 6, marginTop: 14 }}>
{["cards","orders","withdraws"].map(k => (
<button key={k} onClick={() => { setWalletTab(k); setOrderFilter("All"); }} style={{ flex: 1, padding: 10, borderRadius: 20, border: "none", background: walletTab === k ? "#0B3D2E" : "#fff", color: walletTab === k ? "#fff" : "#333", fontWeight: "bold", fontSize: 12 }}>{k === "cards" ? "My Cards" : k === "orders" ? "My Orders" : "My Withdraws"}</button>
))}
</div>
<div style={{ display: "flex", gap: 6, marginTop: 8 }}>
{["All","Pending","Approved","Rejected"].map(f => (
<button key={f} onClick={() => setOrderFilter(f)} style={{ flex: 1, padding: 8, borderRadius: 20, border: "none", background: orderFilter === f ? "#FF6B00" : "#fff", color: orderFilter === f ? "#fff" : "#333", fontWeight: "bold", fontSize: 12 }}>{f}</button>
))}
</div>
{walletTab === "withdraws" && (
<div style={{ marginTop: 12 }}>
<h3>{T.myWithdraws}</h3>
{myWithdraws.filter((w:any) => orderFilter === "All" ? true : w.status === orderFilter).length === 0 ? <div style={{ background: "#fff", padding: 14, borderRadius: 14 }}>{T.noWithdraws}</div> : myWithdraws.filter((w:any) => orderFilter === "All" ? true : w.status === orderFilter).map((w:any, i:number) => (
<div key={i} style={{ background: "#fff", padding: 12, borderRadius: 12, marginBottom: 8 }}>
<b>Rs.{w.amount} - {w.upi}</b>
<div style={{ fontSize: 12 }}>{w.date} - Status: {w.status} | Phone: {w.phone}</div>
</div>
))}
</div>
)}
{walletTab === "cards" && (
<div style={{ marginTop: 12 }}>
<h3>{T.myCards} - {orderFilter}</h3>
{myCards.filter((c:any) => orderFilter === "All" ? true : orderFilter === "Pending" ? !c.scratched : orderFilter === "Approved" ? c.scratched : false).length === 0 ? <div style={{ background: "#fff", padding: 16, borderRadius: 16 }}>{T.noCards}</div> : myCards.filter((c:any) => orderFilter === "All" ? true : orderFilter === "Pending" ? !c.scratched : orderFilter === "Approved" ? c.scratched : false).map((c:any, i:number) => (
<ScratchCard key={i} c={c} i={cards.indexOf(c)} onScratch={scratch} T={T} onNextOrder={() => { setTab("home"); setSelectedStore(null); }} />
))}
</div>
)}
{walletTab === "orders" && (
<div style={{ marginTop: 12 }}>
<h3>{T.myOrders} - {orderFilter}</h3>
{myOrders.filter((o:any) => orderFilter === "All" ? true : o.status === orderFilter).map((o:any, i:number) => (
<div key={i} style={{ background: "#fff", padding: 14, borderRadius: 14, marginBottom: 8 }}>
<b>{o.store} - {o.orderId}</b>
<div>Amount Rs.{o.amount} | {o.orderName || o.submitName || o.userName}</div>
<div>Status: {o.status} {o.rejectReason ? "- Reason: " + o.rejectReason : ""}</div>
{o.billPhoto && <img src={o.billPhoto} onClick={() => setZoomPhoto(o.billPhoto)} style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 10, marginTop: 8, cursor: "pointer" }} />}
{o.status === "Pending" && <button onClick={() => cancelOrder(o)} disabled={busy} style={{ border: "1px solid red", color: "red", background: "#fff", padding: "6px 12px", borderRadius: 8, marginTop: 6 }}>Cancel Order</button>}
</div>
))}
</div>
)}
</div>
)}
{tab === "submit" && (
<div style={{ padding: 16 }}>
<h2>{T.submitOrder}</h2>
<p style={{ fontSize: 12, color: "#666" }}>{T.submitDesc}</p>
<select value={store} onChange={e => setStore(e.target.value)} style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10 }}>
{stores.map(s => <option key={s.name}>{s.name}</option>)}
</select>
<input value={orderId} onChange={e => setOrderId(e.target.value)} placeholder={T.orderId + " - 6+ digits"} style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} />
<input value={amount} onChange={e => setAmount(e.target.value)} placeholder={T.amount} style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} />
<input value={submitName} onChange={e => setSubmitName(e.target.value)} placeholder="Your Name - Ex: Rajesh" style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} />
<div style={{ background: "#fff", padding: 12, borderRadius: 12, marginTop: 10 }}>
<b style={{ fontSize: 13 }}>{T.billTitle} Compulsory</b>
<div style={{ fontSize: 11, color: "#666" }}>{T.billSub}</div>
<input type="file" accept="image/*" onChange={handleOrderPhoto} style={{ marginTop: 8 }} />
{orderPhoto && <img src={orderPhoto} style={{ width: "100%", borderRadius: 10, marginTop: 8 }} />}
</div>
{submitSuccess && <div style={{ background: "#D1FAE5", padding: 16, borderRadius: 14, marginTop: 12, textAlign: "center" }}><b>{T.orderSubmitted}</b><div style={{ fontSize: 12 }}>{T.orderSubmittedSub}</div></div>}
<button onClick={doSubmit} disabled={busy} style={{ width: "100%", marginTop: 14, background: busy ? "#999" : "#FF6B00", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? T.submitting : T.submitBtn}</button>
</div>
)}
{tab === "profile" && (
<div style={{ padding: 16, textAlign: "center" }}>
<label>
{photo ? <img src={photo} style={{ width: 110, height: 110, borderRadius: "50%", objectFit: "cover" }} /> : <div style={{ width: 110, height: 110, background: "#ddd", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, margin: "0 auto" }}>👤</div>}
<input type="file" hidden onChange={handlePhoto} />
</label>
<div style={{ background: "linear-gradient(135deg,#0B3D2E,#FF6B00)", color: "#fff", padding: 14, borderRadius: 14, marginTop: 12 }}>
<div style={{ fontSize: 12 }}>Your User ID</div>
<div style={{ fontSize: 22, fontWeight: "bold" }}>{userId}</div>
<button onClick={() => { navigator.clipboard.writeText(userId); setMsg("User ID Copy Ayyindhi! " + userId); }} style={{ marginTop: 8, background: "#fff", color: "#0B3D2E", border: "none", padding: "6px 14px", borderRadius: 20, fontWeight: "bold", fontSize: 12 }}>Copy User ID</button>
</div>
<input value={name} onChange={e => setName(e.target.value)} placeholder={T.profileName} style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} />
<input value={phone} onChange={e => setPhone(e.target.value)} placeholder={T.profilePhone} style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10, boxSizing: "border-box" }} />
<input value={pass} onChange={e => setPass(e.target.value)} placeholder={T.profilePass} type="password" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #ddd", marginTop: 8, boxSizing: "border-box" }} />
{showForgot ? (
<>
<input value={newPass} onChange={e => setNewPass(e.target.value)} placeholder={T.profileNewPass} type="password" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #ddd", marginTop: 8, boxSizing: "border-box" }} />
<button onClick={doForgot} disabled={busy} style={{ width: "100%", padding: 12, marginTop: 8, background: busy ? "#999" : "#FF9800", color: "#fff", border: "none", borderRadius: 12, fontWeight: "bold" }}>{busy ? T.submitting : T.profileReset}</button>
</>
) : <button onClick={() => setShowForgot(true)} style={{ border: "none", background: "none", color: "#0B3D2E", marginTop: 6, fontWeight: "bold" }}>{T.profileForgot}</button>}
<button onClick={doLogin} disabled={busy} style={{ width: "100%", marginTop: 14, background: busy ? "#999" : "#0B3D2E", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? T.submitting : T.profileUpdate}</button>
<button onClick={doLogout} style={{ width: "100%", marginTop: 8, background: "#fff", border: "1px solid #ddd", padding: 12, borderRadius: 30, fontWeight: "bold" }}>{T.profileLogout}</button>
<button onClick={shareApp} style={{ width: "100%", marginTop: 10, background: "#25D366", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{T.profileShare}</button>
<div onClick={() => setTab("refer")} style={{ background: "#FFF7ED", padding: 14, borderRadius: 14, marginTop: 14, cursor: "pointer", border: "1px solid #FFD9B0" }}>
<b>Refer & Earn - Nee Code: {referCode}</b>
<div style={{ fontSize: 12, color: "#666" }}>{T.profileRefer}</div>
</div>
{isAdminPhone && <div style={{ marginTop: 14 }}><button onClick={() => setTab("admin")} style={{ width: "100%", background: "red", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{T.adminBtn}</button></div>}
</div>
)}
{tab === "info" && (
<div style={{ padding: 16, background: "#FFF8EE" }}>
<h2>{T.infoTitle}</h2>
<div style={{ background: "#F3E5F5", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.partnerTitle}</b>
<p style={{ fontSize: 13, color: "#555" }}>{T.partnerText2}</p>
</div>
<div style={{ background: "#fff", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.aboutTitle}</b>
<p style={{ fontSize: 13, color: "#555" }}>{T.aboutText}</p>
</div>
<div style={{ background: "#FFFBEB", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.rulesBoxTitle}</b>
<p style={{ fontSize: 13, color: "#555", whiteSpace: "pre-line" }}>{T.termsText}</p>
</div>
<div style={{ background: "#FFF7ED", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.affRulesTitle}</b>
<p style={{ fontSize: 13, color: "#555", whiteSpace: "pre-line" }}>{T.affRulesText}</p>
</div>
<div style={{ background: "#fff", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.supportTitle}</b>
<p style={{ fontSize: 13, color: "#555" }}>{T.supportText}</p>
{stores.map(s => <button key={s.name} onClick={() => window.open(s.support, "_blank")} style={{ width: "100%", marginTop: 8, background: "#fff", border: "1px solid #ddd", padding: 12, borderRadius: 12, fontWeight: "bold", textAlign: "left" }}>{s.name} Support</button>)}
</div>
<div style={{ background: "#fff", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.termsTitle}</b>
<p style={{ fontSize: 13, color: "#555", whiteSpace: "pre-line" }}>{T.termsText}</p>
</div>
<div style={{ background: "#fff", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.privacyTitle}</b>
<p style={{ fontSize: 13, color: "#555" }}>{T.privacyText}</p>
</div>
<div style={{ background: "#FFF7ED", padding: 16, borderRadius: 16, marginBottom: 12 }}>
<b>{T.affTitle2}</b>
<p style={{ fontSize: 13, color: "#555" }}>{T.affText2}</p>
</div>
<div style={{ background: "#fff", padding: 16, borderRadius: 16 }}>
<b>{T.contactTitle}</b>
<p style={{ fontSize: 13, color: "#555" }}>{T.contactLine1}<br />{T.contactEmail}<br />{T.contactTime}<br />{T.contactSunday}</p>
<p style={{ fontSize: 12, color: "#555" }}>{T.contactGrievTitle} {T.contactGrievText}</p>
<p style={{ fontSize: 12, color: "#555" }}>{T.contactDeleteTitle} {T.contactDeleteText}</p>
</div>
</div>
)}
{tab === "admin" && (
<div style={{ padding: 16 }}>
{!isAdmin ? (
<div style={{ background: "#fff", padding: 16, borderRadius: 14 }}>
<h2>{T.adminSecret}</h2>
<div style={{ background: "#22c55e", color: "#fff", padding: "8px 12px", borderRadius: 20, display: "inline-block", fontSize: 13, fontWeight: "bold", marginBottom: 10 }}>Live: {liveCount} {T.adminLive}</div>
<input type="password" value={adminPass} onChange={e => setAdminPass(e.target.value)} placeholder={T.adminPassPh} style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", boxSizing: "border-box" }} />
<button onClick={doAdmin} disabled={busy} style={{ width: "100%", marginTop: 10, background: busy ? "#999" : "#0B3D2E", color: "#fff", padding: 12, border: "none", borderRadius: 10, fontWeight: "bold" }}>{busy ? T.submitting : T.adminLogin}</button>
</div>
) : (
<div>
<h2>{T.adminTitle}</h2>
<div style={{ background: "#22c55e", color: "#fff", padding: "8px 12px", borderRadius: 20, display: "inline-block", fontSize: 13, fontWeight: "bold", marginBottom: 10 }}>Live: {liveCount} {T.adminLive}</div>
<div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
{[["banners", T.adminTabBanner],["reviews", T.adminTabReviews],["orders", T.adminTabOrders],["withdraw", T.adminTabWithdraw],["refer", T.adminTabRefer],["cards", T.adminTabCards],["users", T.adminTabUsers],["links", T.adminTabLinks],["stores", T.adminTabStores]].map(([k,label]) => (
<button key={k} onClick={() => setAdminTab(k)} style={{ padding: "8px 12px", borderRadius: 20, border: "none", background: adminTab === k ? "#0B3D2E" : "#fff", color: adminTab === k ? "#fff" : "#333", fontWeight: "bold", fontSize: 12 }}>{label}</button>
))}
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
<div style={{ background: "#E3F2FD", padding: 12, borderRadius: 12 }}>
<small>{T.adminTotalOrders}</small>
<div style={{ fontSize: 20, fontWeight: "bold", color: "#0D47A1" }}>{orders.length}</div>
</div>
<div style={{ background: "#FFF8E1", padding: 12, borderRadius: 12 }}>
<small>{T.adminPending}</small>
<div style={{ fontSize: 20, fontWeight: "bold", color: "#8D4B00" }}>{orders.filter((o:any) => o.status === "Pending").length}</div>
</div>
<div style={{ background: "#E0F7FA", padding: 12, borderRadius: 12 }}>
<small>Approved</small>
<div style={{ fontSize: 20, fontWeight: "bold", color: "#00695C" }}>{approvedCount}</div>
</div>
<div style={{ background: "#FFF3E0", padding: 12, borderRadius: 12 }}>
<small>Total Card Amount</small>
<div style={{ fontSize: 20, fontWeight: "bold", color: "#E65100" }}>Rs.{totalCardAmount}</div>
</div>
<div style={{ background: "#FFEBEE", padding: 12, borderRadius: 12 }}>
<small>{T.adminRejected}</small>
<div style={{ fontSize: 20, fontWeight: "bold", color: "#C62828" }}>{orders.filter((o:any) => o.status === "Rejected").length}</div>
</div>
<div style={{ background: "#E8F5E9", padding: 12, borderRadius: 12 }}>
<small>{T.adminWithdrawReq}</small>
<div style={{ fontSize: 20, fontWeight: "bold", color: "#1B5E20" }}>{withdraws.length}</div>
</div>
<div style={{ background: "#F3E5F5", padding: 12, borderRadius: 12, gridColumn: "span 2", textAlign: "center" }}>
<small>{T.adminWithdrawPaid}</small>
<div style={{ fontSize: 22, fontWeight: "bold", color: "#7B2FF7" }}>Rs.{paidWithdrawn}</div>
</div>
</div>
{adminTab === "banners" && (
<div style={{ marginTop: 14, background: "#fff", padding: 14, borderRadius: 14 }}>
<b>{T.bannerUploadTitle}</b>
<p style={{ fontSize: 12, color: "#666" }}>{T.bannerUploadSub}</p>
{[0,1,2,3].map(i => (
<div key={i} style={{ marginTop: 10 }}>
<b style={{ fontSize: 12 }}>Banner {i + 1}</b>
<input type="file" accept="image/*" onChange={e => handleBannerUpload(i, e)} style={{ display: "block", marginTop: 4 }} />
{bannerPhotos[i] && (
<>
<img src={bannerPhotos[i]} style={{ width: "100%", borderRadius: 10, marginTop: 6 }} />
<button onClick={() => removeBannerPhoto(i)} style={{ marginTop: 6, background: "red", color: "#fff", border: "none", padding: "6px 12px", borderRadius: 20 }}>{T.bannerRemove}</button>
</>
)}
</div>
))}
</div>
)}
{adminTab === "stores" && (
<div style={{ marginTop: 14, background: "#fff", padding: 14, borderRadius: 14 }}>
<b>{T.storePhotoTitle}</b>
<p style={{ fontSize: 12, color: "#666" }}>{T.storePhotoSub}</p>
{stores.map((s, si) => (
<div key={si} style={{ marginTop: 10 }}>
<b style={{ fontSize: 12 }}>{s.name}</b>
<input type="file" accept="image/*" onChange={e => handleStoreUpload(si, e)} style={{ display: "block", marginTop: 4 }} />
{storePhotos[si] && (
<>
<img src={storePhotos[si]} style={{ width: "100%", borderRadius: 10, marginTop: 6 }} />
<button onClick={() => removeStorePhoto(si)} style={{ marginTop: 6, background: "red", color: "#fff", border: "none", padding: "6px 12px", borderRadius: 20 }}>{T.storePhotoRemove}</button>
</>
)}
</div>
))}
</div>
)}
{adminTab === "reviews" && (
<div style={{ marginTop: 14 }}>
<h3>{T.adminReviews}</h3>
{reviews.map((r:any, i:number) => (
<div key={i} style={{ background: "#fff", padding: 12, borderRadius: 12, marginBottom: 8 }}>
<b>{r.name} {"⭐".repeat(r.stars)}</b>
<div style={{ fontSize: 12 }}>{r.text}</div>
<div style={{ fontSize: 11, color: "#999" }}>{r.date}</div>
<button onClick={() => deleteReview(i)} disabled={busy} style={{ marginTop: 6, background: busy ? "#999" : "red", color: "#fff", border: "none", padding: "6px 12px", borderRadius: 20 }}>{busy ? "Wait..." : T.deleteBtn}</button>
</div>
))}
</div>
)}
{adminTab === "refer" && (
<div style={{ marginTop: 14, background: "#fff", padding: 14, borderRadius: 14 }}>
<b>Refer Card - Manual</b>
<p style={{ fontSize: 12, color: "#666" }}>Friend Order Approve ayyaka - Referrer ki ikkada nundi Card ivvu.</p>
<input value={referPhone} onChange={e => setReferPhone(e.target.value)} placeholder="Referrer Phone - 10 Digits" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 10, boxSizing: "border-box" }} />
<input value={referAmt} onChange={e => setReferAmt(e.target.value)} placeholder="Refer Card Amount - Ex: 20" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 10, boxSizing: "border-box" }} />
<input value={referFriendOrder} onChange={e => setReferFriendOrder(e.target.value)} placeholder="Friend Order ID - Ex: OD12345" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 10, boxSizing: "border-box" }} />
<button onClick={giveReferCard} disabled={busy} style={{ width: "100%", marginTop: 12, background: busy ? "#999" : "#7B2FF7", color: "#fff", padding: 13, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? T.submitting : "Refer Card Ivu"}</button>
</div>
)}
{adminTab === "cards" && (
<div style={{ marginTop: 14 }}>
<h3>All Cards - Admin Delete</h3>
<p style={{ fontSize: 12, color: "#666" }}>Total Cards: {cards.length} | Total Amount: Rs.{cards.reduce((s:number, c:any) => s + Number(c.amount || 0), 0)}</p>
{cards.map((c:any, i:number) => (
<div key={i} style={{ background: "#fff", padding: 12, borderRadius: 12, marginBottom: 8 }}>
<b>{c.store} - {c.orderId}</b>
<div style={{ fontSize: 12 }}>Amount: Rs.{c.amount} | Phone: {c.userPhone || c.phone} | Date: {c.date} | {c.scratched ? "Scratched" : "Not Scratched"}</div>
<button onClick={() => deleteCard(i)} disabled={busy} style={{ marginTop: 8, background: busy ? "#999" : "red", color: "#fff", border: "none", padding: "8px 14px", borderRadius: 20, fontWeight: "bold" }}>{busy ? "Wait..." : "Delete This Card"}</button>
</div>
))}
</div>
)}
{adminTab === "users" && (
<div style={{ marginTop: 14, background: "#fff", padding: 14, borderRadius: 14 }}>
<b>Users - Password Reset</b>
<input value={resetPhone} onChange={e => setResetPhone(e.target.value)} placeholder="User Phone - 10 Digits - Ex: 1234567890" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 10, boxSizing: "border-box" }} />
<input value={resetNewPass} onChange={e => setResetNewPass(e.target.value)} placeholder="Kottha Password - Min 4 Digits - Ex: 1234" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 10, boxSizing: "border-box" }} />
<button onClick={() => adminResetPass(resetPhone, resetNewPass)} disabled={busy} style={{ width: "100%", marginTop: 12, background: busy ? "#999" : "#DC2626", color: "#fff", padding: 13, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? T.submitting : "Password Reset Chey"}</button>
<button onClick={loadUsers} disabled={busy} style={{ width: "100%", marginTop: 10, background: "#0B3D2E", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? "Wait..." : "Users List Chudu"}</button>
{adminUsers.map((u:any, i:number) => (
<div key={i} style={{ background: "#FFF8EE", padding: 12, borderRadius: 12, marginTop: 10 }}>
<b>{u.name} - {u.phone}</b>
<div style={{ fontSize: 12 }}>UserID: {u.userId} | Pass: {u.pass} | Refer: {u.referredBy || "-"}</div>
<button onClick={() => { setResetPhone(u.phone); setResetNewPass("1234"); }} style={{ marginTop: 8, background: "#fff", border: "1px solid #ddd", padding: "6px 12px", borderRadius: 20 }}>1234 ga pettu</button>
</div>
))}
</div>
)}
{adminTab === "links" && (
<div style={{ marginTop: 14 }}>
<div style={{ background: "#fff", padding: 14, borderRadius: 14 }}>
<b>Store Links - Ikkada Marchuko!</b>
<p style={{ fontSize: 12, color: "#666" }}>ExtraPe nundi kottha link vasthe - ikkada paste chesi Save kottu!</p>
{stores.map((s, si) => (
<div key={si} style={{ marginTop: 10 }}>
<b style={{ fontSize: 13 }}>{s.name} Link:</b>
<input value={storeLinks[si] || ""} onChange={e => { const nl = [...storeLinks]; nl[si] = e.target.value; setStoreLinks(nl); }} placeholder={s.name + " ExtraPe Link"} style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 4, boxSizing: "border-box" }} />
</div>
))}
<button onClick={saveStoreLinks} disabled={busy} style={{ width: "100%", marginTop: 14, background: busy ? "#999" : "#0B3D2E", color: "#fff", padding: 13, border: "none", borderRadius: 30, fontWeight: "bold" }}>{busy ? "Saving..." : "Save Links"}</button>
</div>
<div style={{ background: "#FFF7ED", padding: 14, borderRadius: 14, marginTop: 14, border: "1px solid #FFD9B0" }}>
<b>Meesho - 10 Products - Admin Edit</b>
<p style={{ fontSize: 12, color: "#666" }}>Photo + Link + Name - Ikkada marchu!</p>
{meeshoProducts.map((p:any, i:number) => (
<div key={i} style={{ background: "#fff", padding: 12, borderRadius: 12, marginTop: 10 }}>
<b>Product {i + 1}</b>
<input value={p.name} onChange={e => { const n = [...meeshoProducts]; n[i].name = e.target.value; setMeeshoProducts(n); }} placeholder="Product Name - Ex: Saree - Rs.299" style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #ddd", marginTop: 6, boxSizing: "border-box" }} />
<input value={p.link} onChange={e => { const n = [...meeshoProducts]; n[i].link = e.target.value; setMeeshoProducts(n); }} placeholder="Meesho ExtraPe Link" style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #ddd", marginTop: 6, boxSizing: "border-box" }} />
<input type="file" accept="image/*" onChange={e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const n = [...meeshoProducts]; n[i].img = r.result; setMeeshoProducts(n); }; r.readAsDataURL(f); }} style={{ marginTop: 6 }} />
{p.img && <img src={p.img} style={{ width: "100%", height: 90, objectFit: "cover", borderRadius: 10, marginTop: 6 }} />}
</div>
))}
<button onClick={async () => { await set(ref(db, "meesho_products"), meeshoProducts); alert("Meesho 10 Products Save Ayyayi!"); }} style={{ width: "100%", marginTop: 12, background: "#570D57", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>Save Meesho Products</button>
</div>
</div>
)}
{adminTab === "orders" && (
<div style={{ marginTop: 14 }}>
<p>{T.adminOrders} {orders.length}</p>
<div style={{ display: "flex", gap: 6, marginTop: 8 }}>
{["All","Pending","Approved","Rejected"].map(f => (
<button key={f} onClick={() => setAdminOrderFilter(f)} style={{ flex: 1, padding: 8, borderRadius: 20, border: "none", background: adminOrderFilter === f ? "#FF6B00" : "#fff", color: adminOrderFilter === f ? "#fff" : "#333", fontWeight: "bold", fontSize: 12 }}>{f}</button>
))}
</div>
{orders.filter((o:any) => adminOrderFilter === "All" ? true : o.status === adminOrderFilter).map((o:any) => {
const i = orders.indexOf(o);
return (
<div key={i} style={{ background: "#fff", padding: 12, borderRadius: 12, marginBottom: 10, marginTop: 10 }}>
<b>{o.store} - {o.orderId}</b>
<div style={{ fontSize: 12 }}>Name: {o.userName || o.submitName} | Phone: {o.userPhone} | UserID: {o.userId || ("PV" + o.userPhone)} | Amount: Rs.{o.amount} | Status: {o.status} {o.reward ? "Card Rs." + o.reward : ""} {o.rejectReason ? "Reason: " + o.rejectReason : ""} | {o.date}</div>
{o.billPhoto && <img src={o.billPhoto} onClick={() => setZoomPhoto(o.billPhoto)} style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 10, marginTop: 8, cursor: "pointer", border: "1px solid #ddd" }} />}
<div style={{ marginTop: 8 }}>
{o.status === "Pending" && (
<>
<input type="number" placeholder="Card Amount - Nuvve Kottu Rs." value={approveAmt[i] || ""} onChange={e => setApproveAmt({...approveAmt, [i]: e.target.value})} style={{ padding: 10, width: 180, marginRight: 6, borderRadius: 8, border: "1px solid #ddd" }} />
<button onClick={() => approve(i)} disabled={busy} style={{ background: busy ? "#999" : "green", color: "#fff", border: "none", padding: "10px 14px", borderRadius: 8 }}>{busy ? "Wait..." : T.adminApprove}</button>
<button onClick={() => reject(i)} disabled={busy} style={{ background: busy ? "#999" : "red", color: "#fff", border: "none", padding: "10px 14px", borderRadius: 8, marginLeft: 6 }}>{busy ? "Wait..." : T.adminReject}</button>
</>
)}
<button onClick={() => deleteOrder(i)} disabled={busy} style={{ marginLeft: 6 }}>{busy ? "Wait..." : T.adminDeleteOrder}</button>
</div>
</div>
);
})}
</div>
)}
{adminTab === "withdraw" && (
<div style={{ marginTop: 14 }}>
<div style={{ background: "#FFF7ED", padding: 14, borderRadius: 14, border: "1px solid #FFD9B0" }}>
<b>Withdraw Limit Setting - Ippudu: Rs.{minWithdraw}</b>
<p style={{ fontSize: 12, color: "#666" }}>Ikkada marchithe - App motham lo auto marchipothundi!</p>
<input value={newMinWithdraw} onChange={e => setNewMinWithdraw(e.target.value)} placeholder="Kottha Limit - Ex: 100 / 200" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 8, boxSizing: "border-box" }} />
<button onClick={async () => { const v = Number(newMinWithdraw); if (!v || v < 10) { alert("Correct Limit Kottu!"); return; } setMinWithdraw(v); setNewMinWithdraw(String(v)); try { await set(ref(db, "settings/minWithdraw"), v); } catch (e) {} alert("Withdraw Limit - Rs." + v + " ki marchipoyindhi!"); }} disabled={busy} style={{ width: "100%", marginTop: 10, background: "#0B3D2E", color: "#fff", padding: 12, border: "none", borderRadius: 30, fontWeight: "bold" }}>Limit Save Chey</button>
</div>
<h3 style={{ marginTop: 14 }}>{T.adminWithdrawTitle}</h3>
{withdraws.map((w:any, i:number) => (
<div key={i} style={{ background: "#fff", padding: 12, borderRadius: 12, marginBottom: 8 }}>
<b>Rs.{w.amount} - {w.upi}</b>
<div style={{ fontSize: 12 }}>Name: {w.name} | Phone: {w.phone} | UserID: {w.userId && w.userId !== "PVundefined" ? w.userId : (w.phone ? "PV" + w.phone : "Old User")} | {w.date} | Status: {w.status}</div>
<button onClick={() => approveWithdraw(i)} disabled={busy} style={{ background: busy ? "#999" : "green", color: "#fff", border: "none", padding: "8px 12px", borderRadius: 8, marginTop: 6 }}>{busy ? "Wait..." : T.adminPaid}</button>
<button onClick={() => rejectWithdraw(i)} disabled={busy} style={{ background: busy ? "#999" : "red", color: "#fff", border: "none", padding: "8px 12px", borderRadius: 8, marginLeft: 6 }}>{busy ? "Wait..." : T.adminReject}</button>
<button onClick={() => deleteWithdraw(i)} disabled={busy} style={{ marginLeft: 6 }}>{busy ? "Wait..." : T.adminDeleteWithdraw}</button>
</div>
))}
</div>
)}
</div>
)}
</div>
)}
{zoomPhoto && (
<div onClick={() => setZoomPhoto("")} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999, padding: 16 }}>
<div>
<img src={zoomPhoto} style={{ width: "100%", maxWidth: 400, borderRadius: 12 }} />
<button onClick={() => setZoomPhoto("")} style={{ width: "100%", marginTop: 10, padding: 12, background: "#fff", border: "none", borderRadius: 30, fontWeight: "bold" }}>Close</button>
</div>
</div>
)}
<div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "#fff", borderTop: "1px solid #eee", display: "flex", justifyContent: "space-around", padding: "10px 0", zIndex: 10 }}>
{[["home","🏠",T.home],["submit","📝",T.submit],["wallet","💰",T.wallet],["info","ℹ️",T.info],["profile","👤",T.profile]].map(([k,ic,lb]:any) => (
<button key={k} onClick={() => setTab(k)} style={{ border: "none", background: "none", fontWeight: tab === k ? "bold" : "normal", color: tab === k ? "#FF6B00" : "#333", fontSize: 12 }}>{ic}<br />{lb}</button>
))}
</div>
</div>
);
}
