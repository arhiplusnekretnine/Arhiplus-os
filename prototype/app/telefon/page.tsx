"use client";
import {useEffect,useMemo,useState} from "react";
type C={id:string;displayName:string;channels?:{kind:string;value:string}[]};
export default function PhoneIntake(){
 const [contacts,setContacts]=useState<C[]>([]),[query,setQuery]=useState(""),[contactId,setContactId]=useState(""),[newContact,setNewContact]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState(""),[done,setDone]=useState<any>(null);
 const [f,setF]=useState<any>({intent:"BUY",source:"PHONE",summary:"",propertyType:"APARTMENT",locations:["Mostar"],nextAction:"Poslati ponudu odgovarajućih nekretnina",priority:"HIGH"});
 useEffect(()=>{fetch("/api/contacts").then(r=>r.ok?r.json():[]).then(setContacts).catch(()=>{})},[]);
 const matches=useMemo(()=>contacts.filter(c=>c.displayName.toLowerCase().includes(query.toLowerCase())||(c.channels||[]).some(x=>x.value.includes(query))).slice(0,8),[contacts,query]);
 const set=(k:string,v:any)=>setF((p:any)=>({...p,[k]:v}));
 const save=async()=>{setBusy(true);setMessage("");try{const payload={...f,contactId:newContact?"":contactId,locations:(f.locationsText||"").split(",").map((x:string)=>x.trim()).filter(Boolean),budgetMin:f.budgetMin||undefined,budgetMax:f.budgetMax||undefined,areaMinM2:f.areaMinM2||undefined,areaMaxM2:f.areaMaxM2||undefined,roomsMin:f.roomsMin||undefined};const r=await fetch("/api/call-intake",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const j=await r.json();if(!r.ok)throw Error(j.error);setDone(j);setMessage("Razgovor je sačuvan. Kreiran je povezani predmet i sljedeći zadatak.");}catch(e:any){setMessage(e.message)}finally{setBusy(false)}};
 return <main style={{minHeight:"100vh",background:"#f4f6f9",color:"#152b43",fontFamily:"Arial,sans-serif",padding:"16px",maxWidth:1100,margin:"auto"}}>
 <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,marginBottom:16}}><div><div style={{fontSize:12,letterSpacing:2,color:"#b18d50",fontWeight:700}}>ARHIPLUS OS · CRM</div><h1 style={{fontSize:25,margin:"6px 0"}}>Brzi unos poziva</h1><p style={{margin:0,color:"#718096",fontSize:13}}>Evidentiraj razgovor dok je klijent na telefonu.</p></div><a href="/" style={{color:"#0b1f3a",fontWeight:700}}>← Radni prostor</a></header>
 {done&&<section style={{background:"#e7f5ed",padding:14,borderRadius:10,marginBottom:12}}><b>Sačuvano</b><div>{done.contact?.displayName} · {done.lead?.title}</div><a href="/" style={{color:"#0b1f3a"}}>Otvori CRM</a></section>}
 <section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:12}}>
 <article style={card}><h2 style={h2}>1. Ko zove?</h2><input style={input} placeholder="Pretraži ime ili telefon" value={query} onChange={e=>{setQuery(e.target.value);setContactId("");setNewContact(false)}}/>
 {query&&matches.map(c=><button key={c.id} onClick={()=>{setContactId(c.id);setNewContact(false);setQuery(c.displayName)}} style={choice}>{c.displayName} · {(c.channels||[]).find(x=>x.kind==="PHONE")?.value||"bez telefona"}</button>)}
 <div style={{display:"flex",gap:8,margin:"10px 0"}}><button style={choice} onClick={()=>{setNewContact(true);setContactId("");setQuery("")}}>+ Novi klijent</button><button style={choice} onClick={()=>{setNewContact(false);setContactId("")}}>Postojeći klijent</button></div>
 {newContact&&<><input style={input} placeholder="Ime *" value={f.firstName||""} onChange={e=>set("firstName",e.target.value)}/><input style={input} placeholder="Prezime" value={f.lastName||""} onChange={e=>set("lastName",e.target.value)}/><input style={input} placeholder="Telefon" inputMode="tel" value={f.phone||""} onChange={e=>set("phone",e.target.value)}/><input style={input} placeholder="E-mail" value={f.email||""} onChange={e=>set("email",e.target.value)}/></>}
 <label style={label}>Vrsta razgovora<select style={input} value={f.intent} onChange={e=>set("intent",e.target.value)}><option value="BUY">Traži kupiti</option><option value="SELL">Želi prodati</option><option value="RENT">Traži zakup</option><option value="LANDLORD">Izdaje nekretninu</option><option value="GENERAL">Ostalo / opći upit</option></select></label>
 </article>
 <article style={card}><h2 style={h2}>2. Šta klijent traži?</h2><label style={label}>Vrsta nekretnine<select style={input} value={f.propertyType} onChange={e=>set("propertyType",e.target.value)}><option value="APARTMENT">Stan</option><option value="HOUSE">Kuća</option><option value="LAND">Zemljište</option><option value="BUSINESS">Poslovni prostor</option><option value="OTHER">Ostalo</option></select></label>
 <label style={label}>Lokacije (odvojiti zarezom)<input style={input} placeholder="Centar, Bijeli Brijeg, Ilići…" value={f.locationsText??"Mostar"} onChange={e=>set("locationsText",e.target.value)}/></label>
 <div style={grid}><label style={label}>Budžet od (KM)<input style={input} inputMode="numeric" value={f.budgetMin||""} onChange={e=>set("budgetMin",e.target.value)}/></label><label style={label}>Budžet do (KM)<input style={input} inputMode="numeric" value={f.budgetMax||""} onChange={e=>set("budgetMax",e.target.value)}/></label></div>
 <div style={grid}><label style={label}>Površina min. m²<input style={input} inputMode="decimal" value={f.areaMinM2||""} onChange={e=>set("areaMinM2",e.target.value)}/></label><label style={label}>Površina max. m²<input style={input} inputMode="decimal" value={f.areaMaxM2||""} onChange={e=>set("areaMaxM2",e.target.value)}/></label></div>
 <div style={grid}><label style={label}>Sobe od<input style={input} inputMode="decimal" value={f.roomsMin||""} onChange={e=>set("roomsMin",e.target.value)}/></label><label style={label}>Kada kupuje?<input style={input} placeholder="Odmah / 3 mjeseca…" value={f.timing||""} onChange={e=>set("timing",e.target.value)}/></label></div>
 </article>
 <article style={card}><h2 style={h2}>3. Zabilježi razgovor</h2><label style={label}>Bilješke – šta je klijent rekao<textarea style={{...input,minHeight:130,resize:"vertical"}} placeholder="Npr. porodica, dvoje djece, traži trosoban stan, lift obavezan, parking poželjan…" value={f.summary} onChange={e=>set("summary",e.target.value)}/></label><label style={label}>Sljedeći korak<input style={input} value={f.nextAction} onChange={e=>set("nextAction",e.target.value)}/></label><label style={label}>Podsjetnik<input style={input} type="datetime-local" value={f.nextActionAt||""} onChange={e=>set("nextActionAt",e.target.value)}/></label><label style={label}>Prioritet<select style={input} value={f.priority} onChange={e=>set("priority",e.target.value)}><option value="NORMAL">Normalan</option><option value="HIGH">Visok</option><option value="URGENT">Hitno</option></select></label></article>
 </section>
 {message&&<p style={{padding:12,background:done?"#e7f5ed":"#fff0ed",borderRadius:8}}>{message}</p>}
 <button disabled={busy} onClick={save} style={{...saveBtn,opacity:busy?.6:1}}>{busy?"Spremam razgovor…":"Sačuvaj razgovor i kreiraj zadatak →"}</button>
 </main>
}
const card:any={background:"#fff",border:"1px solid #e4e9ef",borderRadius:12,padding:16,boxShadow:"0 2px 8px #10203008"};
const h2:any={fontSize:16,color:"#0b1f3a",margin:"0 0 14px"};
const label:any={display:"grid",gap:6,fontSize:12,fontWeight:700,color:"#526174",marginTop:10};
const input:any={width:"100%",padding:11,border:"1px solid #dce3eb",borderRadius:8,fontSize:14,background:"#fff",color:"#152b43",minWidth:0};
const choice:any={display:"block",width:"100%",padding:10,marginTop:6,textAlign:"left",border:"1px solid #dce3eb",borderRadius:8,background:"#f8fafc",color:"#152b43"};
const grid:any={display:"grid",gridTemplateColumns:"1fr 1fr",gap:8};
const saveBtn:any={width:"100%",padding:16,marginTop:16,border:0,borderRadius:9,background:"#0b1f3a",color:"#fff",fontSize:15,fontWeight:700};
