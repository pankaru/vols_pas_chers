
"use client";
import { useState } from "react";

type Item = {
  id:string;
  totalEUR:number;
  carriers:string[];
  legs:{ duration:string; segments:{ from:string; to:string; dep:string; arr:string; carrier:string }[] }[];
};

export default function Home() {
  const [form, setForm] = useState({ origin:"GIG", destination:"LIS", departureDate:"2025-11-12", returnDate:"2025-11-20", adults:1 });
  const [results, setResults] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = async () => {
    setLoading(true); setError(null);
    try{
      const r = await fetch("/api/search", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(form) });
      const j = await r.json(); if(!r.ok) throw new Error(j.error||"Erro na busca");
      setResults(j.items || []);
    }catch(e:any){
      setError(e.message);
    }finally{ setLoading(false); }
  };

  return (
    <main style={{ maxWidth:900, margin:"40px auto", padding:"0 16px" }}>
      <h1>Voos baratos — MVP</h1>
      <p style={{ color:"#555" }}>Funciona sem chaves (dados simulados). Depois você pode plugar Amadeus.</p>

      <section style={{ display:"grid", gap:8, gridTemplateColumns:"repeat(6,1fr)" }}>
        <input placeholder="Origem" value={form.origin} onChange={e=>setForm({...form, origin:e.target.value.toUpperCase()})}/>
        <input placeholder="Destino" value={form.destination} onChange={e=>setForm({...form, destination:e.target.value.toUpperCase()})}/>
        <input type="date" value={form.departureDate} onChange={e=>setForm({...form, departureDate:e.target.value})}/>
        <input type="date" value={form.returnDate} onChange={e=>setForm({...form, returnDate:e.target.value})}/>
        <input type="number" min={1} value={form.adults} onChange={e=>setForm({...form, adults:Number(e.target.value)})}/>
        <button onClick={search} disabled={loading}>{loading ? "Buscando..." : "Buscar"}</button>
      </section>

      {error && <p style={{ color:"crimson" }}>{error}</p>}

      {!!results.length && (
        <ul style={{ listStyle:"none", padding:0, marginTop:20 }}>
          {results.map(r=>(
            <li key={r.id} style={{ border:"1px solid #eee", borderRadius:10, padding:12, marginBottom:10 }}>
              <div style={{ display:"flex", justifyContent:"space-between" }}>
                <div style={{ fontWeight:700, fontSize:18 }}>€{Math.round(r.totalEUR)}</div>
                <small>{Array.from(new Set(r.carriers)).join(", ")}</small>
              </div>
              {r.legs.map((l,i)=>(
                <div key={i} style={{ fontSize:14, marginTop:6 }}>
                  {l.segments[0].from} → {l.segments.slice(-1)[0].to} · {l.duration}
                </div>
              ))}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
