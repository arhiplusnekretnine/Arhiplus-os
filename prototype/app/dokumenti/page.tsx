"use client";
import { useEffect, useState } from "react";
type Row = any;
export default function Documents(){
 const [rows,setRows]=useState<Row[]>([]),[contacts,setContacts]=useState<Row[]>([]),[properties,setProperties]=useState<Row[]>([]);
 const [form,setForm]=useState<Row>({title:"",category:"Ugovor",contactId:"",propertyId:"",file:null});
 const [busy,setBusy]=useState(false),[message,setMessage]=useState(""),[error,setError]=useState("");
 const load=async()=>{setError("");try{const [a,b,c]=await Promise.all([fetch("/api/documents"),fetch("/api/contacts"),fetch("/api/properties")]);const [aj,bj,cj]=await Promise.all([a.json(),b.json(),c.json()]);if(!a.ok)throw Error(aj.error);if(!b.ok)throw Error(bj.error);if(!c.ok)throw Error(cj.error);setRows(aj);setContacts(bj);setProperties(cj)}catch(e:any){setError(e.message)}};
 useEffect(()=>{load()},[]);
 const save=async(e:any)=>{e.preventDefault();setBusy(true);setError("");setMessage("");try{if(!form.file)throw Error("Odaberi datoteku.");if(!form.contactId&&!form.propertyId)throw Error("Dokument poveži s klijentom ili nekretninom.");const fd=new FormData();fd.append("file",form.file);fd.append("title",form.title||form.file.name);fd.append("category",form.category);if(form.contactId)fd.append("contactId",form.contactId);if(form.propertyId)fd.append("propertyId",form.propertyId);const r=await fetch("/api/documents/upload",{method:"POST",body:fd});const j=await r.json();if(!r.ok)throw Error(j.error);setForm({title:"",category:"Ugovor",contactId:"",propertyId:"",file:null});const input=document.getElementById("document-file") as HTMLInputElement|null;if(input)input.value="";setMessage("Dokument je privatno pohranjen u Neon Object Storage i evidentiran u dosjeu.");await load()}catch(e:any){setError(e.message)}finally{setBusy(false)}};
 const update=async(id:string,status:string)=>{setError("");const r=await fetch("/api/documents/"+id,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status})});const j=await r.json();if(!r.ok){setError(j.error);return}await load()};
 const fmt=(n:any)=>n?new Intl.NumberFormat("bs-BA").format(Number(n))+" B":"—";
 return <main className="main" style={{maxWidth:1250,margin:"auto"}}>
 <header className="topbar"><div><div className="eyebrow">ARHIPLUS OS / DOKUMENTI</div><h1>Dokumenti i dosjei</h1><p>Privatni upload, kontrola pristupa i evidencija dokumenata klijenata i nekretnina.</p></div><a href="/" className="soft">← Radni prostor</a></header>
 {error&&<div className="error-banner">{error}</div>}{message&&<div className="success-note">{message}</div>}
 <div className="notice"><b>Privatno spremište:</b> datoteke se čuvaju u privatnom Neon bucketu. Preuzimanje je dostupno samo prijavljenim korisnicima s dozvolom za dokumente; link za preuzimanje kratko važi. Ne stavljati lične dokumente u javne linkove ili privatne poruke.</div>
 <section className="workspace">
 <div className="panel"><h2>Dodaj dokument</h2><form className="data-form" onSubmit={save}>
 <label>Naziv dokumenta<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Ako ostane prazno, koristi se naziv datoteke"/></label>
 <label>Kategorija<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{["Lična karta","ZK izvadak","Posjedovni list","Katastarski plan","Ugovor","Punomoć","Dozvola","AML/KYC","Fotografija","Video","Ostalo"].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Klijent<select value={form.contactId} onChange={e=>setForm({...form,contactId:e.target.value})}><option value="">Nije povezano</option>{contacts.map(c=><option key={c.id} value={c.id}>{c.displayName}</option>)}</select></label>
 <label>Nekretnina<select value={form.propertyId} onChange={e=>setForm({...form,propertyId:e.target.value})}><option value="">Nije povezano</option>{properties.map(p=><option key={p.id} value={p.id}>{p.reference} · {p.title}</option>)}</select></label>
 <label>Datoteka (PDF, JPG, PNG, WEBP, DOCX, XLSX, TXT · do 25 MB)<input id="document-file" type="file" required accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx,.txt,application/pdf,image/jpeg,image/png,image/webp" onChange={e=>setForm({...form,file:e.target.files?.[0]||null})}/></label>
 {form.file&&<p className="hint">{form.file.name} · {fmt(form.file.size)}</p>}
 <button className="primary" disabled={busy}>{busy?"Pohranjujem…":"Privatno pohrani dokument"}</button>
 </form></div>
 <div className="panel"><div className="panel-head"><div><h2>Registar dokumenata</h2><p>{rows.length} evidentiranih dokumenata</p></div><button className="soft" onClick={load}>↻ Osvježi</button></div>
 {rows.map(x=><article className="dossier-block" key={x.id}><small>{x.category} · {x.status} · {fmt(x.sizeBytes)}</small><h3>{x.title}</h3><p>{contacts.find(c=>c.id===x.contactId)?.displayName||""}{x.propertyId?" · "+(properties.find(p=>p.id===x.propertyId)?.reference||"Nekretnina"):""}</p><span className="pill">{x.restricted?"Privatno / ograničen pristup":"Standardni pristup"}</span><div className="button-row" style={{marginTop:10}}><button className="primary" onClick={()=>window.open("/api/documents/"+x.id+"/download","_blank","noopener,noreferrer")}>Preuzmi</button><button className="soft" onClick={()=>update(x.id,"REVIEW")}>Na pregled</button><button className="soft" onClick={()=>update(x.id,"APPROVED")}>Odobri</button></div></article>)}
 {!rows.length&&<div className="empty">Nema dokumenata. Dodaj prvi dokument iz obrasca.</div>}
 </div></section></main>
}