Meesho", color: "#570D57" },
  { name: "Amazon", color: "#FF9900" },
];
export default function Home() {
  const [tab, setTab] = useState("home");
  const [photo, setPhoto] = useState<any>(null);
  const [leavingTo, setLeavingTo] = useState<any>(null);
  const handlePhoto = (e:any)=>{ const f=e.target.files[0]; if(f) setPhoto(URL.createObjectURL(f)); };
  if (leavingTo) return (<div style={{padding:30,textAlign:"center",fontFamily:"sans-serif"}}><h1>You are leaving Paisa Vasool</h1><p>You will be redirected to {leavingTo} via Affiliate Link.</p><button onClick={()=>setLeavingTo(null)} style={{background:"#FF6B00",color:"#fff",padding:"12px 24px",border:"none",borderRadius:30,fontWeight:"bold"}}>Continue to {leavingTo}</button><br/><button onClick={()=>setLeavingTo(null)} style={{marginTop:10,border:"none",background:"none"}}>Go Back</button></div>);
  return (
    <div style={{maxWidth:430,margin:"0 auto",minHeight:"100vh",background:"#FFF8EE",paddingBottom:90,fontFamily:"sans-serif"}}>
      <div style={{background:"#0B3D2E",color:"#fff",padding:16,display:"flex",justifyContent:"space-between",alignItems:"center",borderRadius:"0 0 24px 24px"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:40,height:40,background:"linear-gradient(135deg,#FF6B00,#22c55e)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,fontWeight:"bold"}}>₹</div><b style={{fontSize:20}}>Paisa Vasool</b></div>
        <label style={{cursor:"pointer"}}>{photo ? <img src={photo} style={{width:40,height:40,borderRadius:"50%",objectFit:"cover"}}/> : <div style={{width:40,height:40,background:"rgba(255,255,255,0.2)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>👤</div>}<input type="file" accept="image/*" hidden onChange={handlePhoto}/></label>
      </div>
      {tab==="home" && <div style={{padding:16}}>
        <h1 style={{fontSize:28,lineHeight:1.2,margin:0}}>Shop & Earn<br/>Scratch Card Win</h1>
        <p style={{color:"#666",fontSize:14}}>Your favorite stores, with a little something back.</p>
        <div style={{background:"linear-gradient(90deg,#FF6B00,#0B3D2E)",color:"#fff",padding:16,borderRadius:16}}><b>1 Order = 1 Scratch Card</b><div style={{fontSize:13,opacity:0.9}}>Win ₹5 to ₹100 - Scratch Card is given by Paisa Vasool, not by store.</div></div>
        <h2>Partner Stores</h2>
        {stores.map(s=><div key={s.name} style={{background:"#fff",padding:16,borderRadius:16,marginBottom:12,boxShadow:"0 2px 8px rgba(0,0,0,0.05)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><b style={{fontSize:18,color:s.color}}>{s.name}</b><span style={{background:"#FFF0E0",color:"#FF6B00",fontSize:11,padding:"4px 8px",borderRadius:20,fontWeight:"bold"}}>1 ORDER = 1 SCRATCH CARD</span></div>
          <p style={{fontSize:14,margin:"8px 0 2px"}}>Shop & Get 1 Scratch Card</p>
          <p style={{fontSize:11,color:"#888",margin:0}}>Win ₹5 to ₹100. Scratch Card is given by Paisa Vasool, not by store.</p>
          <button onClick={()=>setLeavingTo(s.name)} style={{width:"100%",marginTop:12,background:"#0B3D2E",color:"#fff",padding:12,border:"none",borderRadius:30,fontWeight:"bold"}}>Shop Now</button>
          <p style={{fontSize:10,textAlign:"center",color:"#aaa"}}>Via Affiliate Link - You will be redirected</p>
        </div>)}
        <div style={{background:"#fff",padding:16,borderRadius:16}}><b>Customer Reviews</b><p style={{color:"#888",fontSize:14}}>Be first to review</p><button style={{border:"1px solid #ddd",padding:"8px 16px",borderRadius:20,background:"#fff",fontWeight:"bold"}}>Write Review</button></div>
        <p style={{fontSize:10,color:"#aaa",textAlign:"center",marginTop:12}}>Paisa Vasool is not official app of Flipkart, AJIO, Myntra, Meesho, Amazon. We are affiliate partner. All trademarks belong to respective owners.</p>
      </div>}
      {tab==="wallet" && <div style={{padding:16}}><div style={{background:"#0B3D2E",color:"#fff",padding:20,borderRadius:16}}><div>Available Balance</div><div style={{fontSize:32,fontWeight:"bold"}}>₹0.00</div></div><div style={{background:"#fff",padding:16,borderRadius:16,marginTop:12}}><b>Scratch Cards</b><p style={{color:"#888"}}>No scratch cards yet</p></div><div style={{background:"#fff",padding:16,borderRadius:16,marginTop:12}}><b>My Orders</b><p style={{color:"#888"}}>No orders yet</p></div></div>}
      {tab==="submit" && <div style={{padding:16}}><h2>Submit Your Order</h2><select style={{width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",marginTop:10}}><option>Select Store</option>{stores.map(s=><option key={s.name}>{s.name}</option>)}</select><input placeholder="Order ID" style={{width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",marginTop:10,boxSizing:"border-box"}}/><input placeholder="Order Amount ₹" style={{width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",marginTop:10,boxSizing:"border-box"}}/><input placeholder="UPI ID" style={{width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",marginTop:10,boxSizing:"border-box"}}/><button style={{width:"100%",marginTop:14,background:"#FF6B00",color:"#fff",padding:12,border:"none",borderRadius:30,fontWeight:"bold"}}>Submit for Verification</button></div>}
      {tab==="profile" && <div style={{padding:16,textAlign:"center"}}><label>{photo ? <img src={photo} style={{width:110,height:110,borderRadius:"50%",objectFit:"cover"}}/> : <div style={{width:110,height:110,background:"#ddd",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:40,margin:"0 auto"}}>👤</div>}<input type="file" hidden onChange={handlePhoto}/></label><p style={{fontSize:12,color:"#888"}}>Click to Upload Photo</p><input placeholder="Name" style={{width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",marginTop:10,boxSizing:"border-box"}}/><input placeholder="Phone" style={{width:"100%",padding:12,borderRadius:12,border:"1px solid #ddd",marginTop:10,boxSizing:"border-box"}}/><button style={{width:"100%",marginTop:14,background:"#0B3D2E",color:"#fff",padding:12,border:"none",borderRadius:30,fontWeight:"bold"}}>Login / Sign Up</button></div>}
      <div style={{position:"fixed",bottom:0,maxWidth:430,width:"100%",background:"#fff",borderTop:"1px solid #eee",display:"flex",justifyContent:"space-around",padding:"12px 0",fontSize:11,fontWeight:"bold"}}>
        <button onClick={()=>setTab("home")} style={{border:"none",background:"none"}}>🏠<br/>Home</button>
        <button onClick={()=>setTab("home")} style={{border:"none",background:"none"}}>🛍️<br/>Stores</button>
        <button onClick={()=>setTab("wallet")} style={{border:"none",background:"none"}}>👛<br/>Wallet</button>
        <button onClick={()=>setTab("profile")} style={{border:"none",background:"none"}}>👤<br/>Profile</button>
        <button onClick={()=>setTab("submit")} style={{border:"none",background:"none"}}>📝<br/>Submit</button><button onClick={()=>setTab("profile")} style={{border:"none",background:"none"}}>👤<br/>Profile</button><button onClick={()=>setTab("admin")} style={{border:"none",background:"none",color:"red"}}>🔐<br/>Admin</button></div>
</div>);}
}