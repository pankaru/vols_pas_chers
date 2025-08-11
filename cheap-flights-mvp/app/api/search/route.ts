
import { NextRequest, NextResponse } from "next/server";
import { mockOffers } from "@/lib/mock";

export async function POST(req: NextRequest) {
  const { origin, destination, departureDate, returnDate, adults = 1, cabin = "ECONOMY" } = await req.json();

  const hasAmadeus = !!process.env.AMADEUS_KEY && !!process.env.AMADEUS_SECRET;
  if (!hasAmadeus) {
    // Modo MOCK: gera resultados fictícios plausíveis
    const items = mockOffers(origin, destination, departureDate, returnDate || undefined, 12);
    return NextResponse.json({ items });
  }

  try {
    // Obter token
    const tokenRes = await fetch("https://test.api.amadeus.com/v1/security/oauth2/token", {
      method: "POST",
      headers: { "Content-Type":"application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: process.env.AMADEUS_KEY!,
        client_secret: process.env.AMADEUS_SECRET!
      })
    });
    const token = await tokenRes.json();
    if(!token.access_token) throw new Error("Falha ao autenticar na Amadeus");

    const url = new URL("https://test.api.amadeus.com/v2/shopping/flight-offers");
    url.search = new URLSearchParams({
      originLocationCode: origin,
      destinationLocationCode: destination,
      departureDate,
      returnDate: returnDate || "",
      adults: String(adults),
      travelClass: cabin,
      currencyCode: "EUR",
      max: "20",
      nonstop: "false"
    }).toString();

    const offersRes = await fetch(url.toString(), { headers: { Authorization: `Bearer ${token.access_token}` } });
    if(!offersRes.ok) {
      const t = await offersRes.text();
      throw new Error(`Amadeus erro ${offersRes.status}: ${t}`);
    }
    const data = await offersRes.json();
    const items = (data.data || []).map((o:any) => ({
      id: o.id,
      totalEUR: parseFloat(o.price.total),
      carriers: o.itineraries.flatMap((it:any) => it.segments.map((s:any)=>s.carrierCode)),
      legs: o.itineraries.map((it:any)=> ({
        duration: it.duration,
        segments: it.segments.map((s:any)=>({
          from: s.departure.iataCode, to: s.arrival.iataCode,
          dep: s.departure.at, arr: s.arrival.at, carrier: s.carrierCode
        }))
      }))
    })).sort((a:any,b:any)=>a.totalEUR-b.totalEUR);

    return NextResponse.json({ items });
  } catch (e:any) {
    return NextResponse.json({ error: e.message || "Erro inesperado" }, { status: 500 });
  }
}
