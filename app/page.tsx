"use client";
import { useState, useEffect } from "react";

const ADMIN_PHONE = "7569250736";
const ADMIN_PASS = "1234";

export default function Home(){
  const [tab,setTab]=useState("home");
  const [phone,setPhone]=useState("");
  const [name,setName]=useState("Rajesh");
  const [upi,setUpi]=useState("");
  const [orders,setOrders]=useState<any[]>([]);
  const [cards,setCards]=useState<any[]>([]);
  const [withdraws,setWithdraws]=useState<any[]>([]);
  const [isAdmin,setIsAdmin]=useState(false);
  const [adminPass,setAdminPass]=useState("");
  const [logoTap,setLogoTap]=useState(0);
  const [msg,setMsg]=useState("");
  const [store,setStore]=useState("Flipkart");
  const [orderId,setOrderId]=useState("");
  const [amount,setAmount]=useState("");
  const [approveAmt,setApproveAmt]=useState<any>({});
  const [withdrawAmt,setWithdrawAmt]=useState("");

  const isAdminPhone = phone === ADMIN_PHONE;
  const isAdminUser = isAdmin || isAdminPhone;

  useEffect(()=>{
    try{
      setOrders(JSON.parse(localStorage.getItem("pv_orders")||"[]"));
      setCards(JSON.parse(localStorage.getItem("pv_cards")||"[]"));
      setWithdraws(JSON.parse(localStorage.getItem("pv_withdraws")||"[]"));
      setPhone(localStorage.getItem("pv_phone")||"");
      setName(localStorage.getItem("pv_name")||"Rajesh");
      setUpi(localStorage.getItem("pv_upi")||"");
    }catch(e){}
  },[]);

  const total = cards.reduce((s:number,c:any)=>s+Number(c.amount||0),0);
  const paidWithdrawn = withdraws.filter((w:any)=>w.status==="Paid").reduce((s:number,w:any)=>s+Number(w.amount||0),0);
  const withdrawable = Math.max(0, total - paidWithdrawn);

  const doAdmin = () => { if(adminPass===ADMIN_PASS){ setIsAdmin(true); setMsg("Admin Login Success!"); } else alert("Wrong Password!"); };

  const submitOrder = ()=>{
    if(!orderId || !amount){ alert("Order ID & Amount Petti Mama!"); return; }
    const no=[{store,orderId,amount:Number(amount),user:name,phone,date:new Date().toLocaleDateString(),status:"Pending",reward:0},...orders];
    setOrders(no); localStorage.setItem("pv_orders",JSON.stringify(no));
    setOrderId(""); setAmount(""); setMsg("Order Submitted! Admin Verify Chestharu!");
  };

  const approve = (i:number)=>{ if(!isAdminUser){alert("Only Admin");return;} const amt=approveAmt[i]; if(!amt){alert("Amount Enter Chey Mama!");return;} const no=[...orders]; no[i].status="Approved"; no[i].reward=amt; setOrders(no); localStorage.setItem("pv_orders",JSON.stringify(no)); const nc=[{amount:Number(amt),store:no[i].store,orderId:no[i].orderId,date:new Date().toLocaleDateString(),scratched:false},...cards]; setCards(nc); localStorage.setItem("pv_cards",JSON.stringify(nc)); setMsg("Approved! User Ki Rs."+amt+" Card Vellindhi!"); };

  const reject = (i:number)=>{ if(!isAdminUser){alert("Only Admin");return;} const no=[...orders]; no[i].status="Rejected"; setOrders(no); localStorage.setItem("pv_orders",JSON.stringify(no)); };

  const approveWithdraw = (i:number)=>{ if(!isAdminUser){alert("Only Admin");return;} const nw=[...withdraws]; nw[i].status="Paid"; setWithdraws(nw); localStorage.setItem("pv_withdraws",JSON.stringify(nw)); setMsg("Withdraw Paid! UPI Ki Pampincha Mama!"); };

  const rejectWithdraw = (i:number)=>{ if(!isAdminUser){alert("Only Admin");return;} const nw=[...withdraws]; nw[i].status="Rejected"; setWithdraws(nw); localStorage.setItem("pv_withdraws",JSON.stringify(nw)); };

  const onLogoTap = ()=>{ const n=logoTap+1; setLogoTap(n); if(n>=5){ setLogoTap(0); setTab("admin"); setMsg("Secret Admin Open Aindhi!"); } };

  const requestWithdraw = ()=>{
    const amt = Number(withdrawAmt || withdrawable);
    if(!amt || amt<=0){ alert("Withdraw Amount Ledhu Mama!"); return; }
    if(amt>withdrawable){ alert("Withdrawable Kanna Ekkuva Aduguthunnav Mama!"); return; }
    if(!upi){ alert("UPI Petti Mama!"); return; }
    const nw=[{amount:amt,name,phone,upi,date:new Date().toLocaleDateString(),status:"Pending"},...withdraws];
    setWithdraws(nw); localStorage.setItem("pv_withdraws",JSON.stringify(nw));
    setWithdrawAmt(""); setMsg("Withdraw Request Sent! Admin Approve Chesaka 48 Hours Lo UPI Ki Vasthadhi!");
  };

  const saveProfile = ()=>{ localStorage.setItem("pv_phone",phone); localStorage.setItem("pv_name",name); localStorage.setItem("pv_upi",upi); setMsg("Profile Updated!"); };

  return(
    <div style={{maxWidth:480,margin:"0 auto",background:"#FFF8E7",minHeight:"100vh",paddingBottom:80,fontFamily:"sans-serif"}}>
      <div onClick={onLogoTap} style={{background:"#0B3D2E",color:"#fff",padding:14,display:"flex",alignItems:"center",gap:10}}><b>₹ Paisa Vasool</b></div>
      {msg && <div style={{background:"#E8F5E9",padding:10,margin:10,borderRadius:8}}>{msg} <span onClick={()=>setMsg("")} style={{float:"right",cursor:"pointer"}}>X</span></div>}

      {tab==="home" && (<div style={{padding:12}}>
        <h2>Shop & Earn<br/>Scratch Card Win</h2>
        <p>Hi {name}! Your favorite stores, with a little something back.</p>
        <div style={{background:"#FFF3CD",padding:12,borderRadius:10}}><b>1 Order = 1 Scratch Card</b><br/>Store Lo Order Cheyandi! 48 Hours Lo Scratch Card Unlock Avuthundhi! Win ₹5 to ₹100. Scratch Card is given by Paisa Vasool, NOT by store.</div>
        <h3>Shop by Category</h3>
        <div style={{display:"flex",gap:10}}> <div>Sarees<br/>From ₹299</div><div>Dresses<br/>From ₹399</div><div>Kurtis<br/>From ₹249</div><div>Footwear<br/>From ₹499</div></div>
        <h3>Partner Stores</h3><div style={{display:"flex",gap:10}}><div>Flipkart SALE 50%</div><div>AJIO</div></div>
      </div>)}

      {tab==="wallet" && (<div style={{padding:12}}>
        <div style={{display:"flex",gap:10}}>
          <div style={{flex:1,background:"#fff",padding:10,borderRadius:10}}><small>Pending Orders</small><h3>{orders.filter((o:any)=>o.status==="Pending").length} Orders</h3></div>
          <div style={{flex:1,background:"#fff",padding:10,borderRadius:10}}><small>Confirmed Orders</small><h3>{orders.filter((o:any)=>o.status==="Approved").length} Orders</h3></div>
        </div>
        <div style={{display:"flex",gap:10,marginTop:10}}>
          <div style={{flex:1,background:"#fff",padding:10,borderRadius:10}}><small>Withdrawable</small><h3>₹{withdrawable}.00</h3><small>Scratch Chesi Gelichindhi</small></div>
          <div style={{flex:1,background:"#fff",padding:10,borderRadius:10}}><small>Withdrawn</small><h3>₹{paidWithdrawn}.00</h3><small>Ippati Varaku Theesukunnadhi</small></div>
        </div>
        <input value={withdrawAmt} onChange={e=>setWithdrawAmt(e.target.value)} placeholder={"Withdraw Amount - Max ₹"+withdrawable} style={{width:"100%",padding:12,marginTop:10,borderRadius:10,border:"1px solid #ddd"}}/>
        <button onClick={requestWithdraw} style={{width:"100%",background:"#7B2FF7",color:"#fff",padding:12,border:"none",borderRadius:10,marginTop:8}}>Withdraw Now - ₹{withdrawable} Withdraw Chey</button>
        <h3>🎫 My Scratch Cards</h3>
        {cards.map((c:any,i:number)=>(<div key={i} style={{background:"#333",color:"#fff",padding:12,borderRadius:10,marginBottom:8}}>{c.store} - {c.orderId}<br/><b>₹{c.amount} Won! 🎉</b></div>))}
        <h3>📦 My Orders</h3>
        {orders.map((o:any,i:number)=>(<div key={i} style={{background:"#fff",padding:10,borderRadius:10,marginBottom:8}}>{o.store} - {o.orderId}<br/>Amount ₹{o.amount} | Status: {o.status} {o.reward?`- Reward ₹${o.reward}`:""}</div>))}
      </div>)}

      {tab==="submit" && (<div style={{padding:12}}>
        <h3>Submit Order</h3>
        <select value={store} onChange={e=>setStore(e.target.value)} style={{width:"100%",padding:12,marginBottom:8}}><option>Flipkart</option><option>AJIO</option><option>Myntra</option><option>Amazon</option></select>
        <input value={orderId} onChange={e=>setOrderId(e.target.value)} placeholder="Order ID" style={{width:"100%",padding:12,marginBottom:8}}/>
        <input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Amount ₹" style={{width:"100%",padding:12,marginBottom:8}}/>
        <button onClick={submitOrder} style={{width:"100%",background:"#0B3D2E",color:"#fff",padding:12,border:"none",borderRadius:10}}>Submit Order</button>
      </div>)}

      {tab==="info" && (<div style={{padding:12}}><h3>ℹ️ Info - Rules & Policies</h3><p>Paisa Vasool is an independent rewards & shopping discovery app from Rajahmundry, Andhra Pradesh. We help users discover deals on popular stores and reward them with Scratch Cards from our own pocket.</p></div>)}

      {tab==="profile" && (<div style={{padding:12}}>
        <h3>Profile</h3>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" style={{width:"100%",padding:12,marginBottom:8}}/>
        <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone" style={{width:"100%",padding:12,marginBottom:8}}/>
        <input value={upi} onChange={e=>setUpi(e.target.value)} placeholder="UPI ID" style={{width:"100%",padding:12,marginBottom:8}}/>
        <button onClick={saveProfile} style={{width:"100%",background:"#0B3D2E",color:"#fff",padding:12,border:"none",borderRadius:10}}>Update ✅</button>
        {isAdminUser && (<div style={{marginTop:16}}><h3>🔐 Admin Panel - Secret (Only For You)</h3><p>Total Orders: {orders.length} | Pending: {orders.filter((o:any)=>o.status==="Pending").length}</p>
          {orders.map((o:any,i:number)=>(<div key={i} style={{background:"#fff",padding:10,borderRadius:10,marginBottom:8}}>{o.store} - {o.orderId}<br/>User: {o.user} - {o.phone}<br/>Order Amount ₹{o.amount} | Status: {o.status} {o.reward?`- Gave ₹${o.reward} Card ✅`:""}<br/>
          {o.status==="Pending" && (<><input placeholder="Reward ₹" onChange={e=>setApproveAmt({...approveAmt,[i]:e.target.value})} style={{padding:8,marginTop:6}}/> <button onClick={()=>approve(i)} style={{background:"green",color:"#fff",padding:8,border:"none",borderRadius:6}}>Approve</button> <button onClick={()=>reject(i)} style={{background:"red",color:"#fff",padding:8,border:"none",borderRadius:6}}>Reject</button></>)}
          </div>))}
        </div>)}
      </div>)}

      {tab==="admin" && (<div style={{padding:12}}>
        <h3>🔐 Admin Login</h3>
        <input value={adminPass} onChange={e=>setAdminPass(e.target.value)} placeholder="Admin Password" type="password" style={{width:"100%",padding:12,marginBottom:8}}/>
        <button onClick={doAdmin} style={{width:"100%",background:"#0B3D2E",color:"#fff",padding:12,border:"none",borderRadius:10}}>Login As Admin</button>
        {isAdminUser && <p>Admin Login Success! Profile Lo Admin Panel Chudu Mama!</p>}
      </div>)}

      {isAdminUser && (<div style={{padding:12}}>
        <h3>💰 Withdraw Requests</h3>
        {withdraws.length===0 && <p>No Withdraw Requests</p>}
        {withdraws.map((w:any,i:number)=>(<div key={i} style={{background:"#fff",padding:12,borderRadius:10,marginBottom:8,border:"1px solid #ddd"}}><b>₹{w.amount} - {w.name} - {w.phone}</b><br/>UPI: {w.upi} | {w.date} | Status: {w.status}<br/>
        {w.status==="Pending" && (<div style={{display:"flex",gap:8,marginTop:8}}><button onClick={()=>approveWithdraw(i)} style={{flex:1,background:"green",color:"#fff",padding:10,border:"none",borderRadius:8}}>Paid ✅</button><button onClick={()=>rejectWithdraw(i)} style={{flex:1,background:"red",color:"#fff",padding:10,border:"none",borderRadius:8}}>Reject</button></div>)}
        </div>))}
      </div>)}

      <div style={{position:"fixed",bottom:0,left:0,right:0,background:"#fff",display:"flex",justifyContent:"space-around",padding:10,borderTop:"1px solid #eee",maxWidth:480,margin:"0 auto"}}>
        <span onClick={()=>setTab("home")}>🏠 Home</span><span onClick={()=>setTab("wallet")}>👛 Wallet</span><span onClick={()=>setTab("submit")}>📝 Submit</span><span onClick={()=>setTab("info")}>ℹ️ Info</span><span onClick={()=>setTab("profile")}>👤 Profile</span>
      </div>
    </div>
  );
}