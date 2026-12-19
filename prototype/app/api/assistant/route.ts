import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
const agencyFacts = "Arhiplus nekretnine, Kralja Tvrtka 3, Mostar. Agencija za posredovanje u prometu nekretnina. Za posredničke usluge važeći cjenovnik i ugovor potvrđuju se direktno s agencijom; ne obećavaj pravne ili finansijske ishode.";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const question = String(body.message || "").trim().slice(0, 2000);
    if (!question) return NextResponse.json({ error: "Napiši pitanje." }, { status: 400 });
    const properties = await prisma.property.findMany({
      where: { status: "ACTIVE" },
      take: 80,
      orderBy: { updatedAt: "desc" },
      select: { reference: true, title: true, propertyType: true, transactionType: true, city: true, locality: true, areaNetM2: true, rooms: true, askingPrice: true, currency: true, publicDescription: true }
    });
    const context = properties.map(p => ({ ref:p.reference,title:p.title,type:p.propertyType,deal:p.transactionType,city:p.city,area:p.areaNetM2?Number(p.areaNetM2):null,rooms:p.rooms?Number(p.rooms):null,price:p.askingPrice?Number(p.askingPrice):null,currency:p.currency,description:p.publicDescription })).slice(0,60);
    const apiKey = process.env.AI_GATEWAY_API_KEY;
    if (apiKey) {
      const response = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
        method: "POST", headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: process.env.ARHIPLUS_AI_MODEL || "openai/gpt-4.1-mini",
          messages: [
            { role: "system", content: "Ti si virtualni asistent Arhiplus nekretnina u Mostaru. Odgovaraj na bosanskom, kratko, jasno i ljubazno. Koristi samo činjenice iz konteksta. Nikad ne izmišljaj dostupnost, cijene, pravne uslove, proviziju ili termine. Ako nema podatka, reci da će agent provjeriti. Ne prikazuj interne bilješke, podatke vlasnika, lične podatke niti nejavne nekretnine. " + agencyFacts + " Javni aktivni oglasi (JSON): " + JSON.stringify(context) },
            { role: "user", content: question }
          ],
          temperature: 0.2, max_tokens: 450
        })
      });
      if (response.ok) {
        const data = await response.json();
        const answer = data.choices?.[0]?.message?.content;
        if (answer) return NextResponse.json({ answer, mode: "ai" });
      }
    }
    const q = question.toLocaleLowerCase("bs");
    let answer = "";
    if (/stan|kuć|kuca|zemlji|poslovn|nekretn|oglas|prodaj|iznajm|iznajmlj/.test(q)) {
      const matches = properties.filter(p => {
        const text = [p.title,p.propertyType,p.transactionType,p.city,p.locality,p.publicDescription].join(" ").toLocaleLowerCase("bs");
        return q.split(/\\s+/).filter(w=>w.length>3).some(w=>text.includes(w));
      }).slice(0,5);
      answer = matches.length ? "Mogu izdvojiti ove trenutno aktivne oglase: " + matches.map(p => p.title + " (" + p.city + (p.askingPrice ? ", " + Number(p.askingPrice).toLocaleString("bs-BA") + " " + p.currency : "") + ")").join("; ") + ". Za detalje i potvrdu dostupnosti kontaktirat će vas agent." : "Trenutno ne mogu pronaći aktivan oglas koji odgovara opisu. Napišite grad, vrstu nekretnine i okvirni budžet pa ćemo proslijediti upit agentu.";
    } else if (/kontakt|telefon|adresa|gdje|gdje ste|lokacija/.test(q)) {
      answer = "Arhiplus nekretnine možete kontaktirati u poslovnici na adresi Kralja Tvrtka 3, Mostar. Pošaljite nam ime i broj telefona kroz kontakt obrazac na portalu kako bi vam se agent javio.";
    } else if (/proviz|komis|naknad|cijena uslug/.test(q)) {
      answer = "Uslovi posredovanja i naknada definišu se važećim cjenovnikom i potpisanim ugovorom o posredovanju. Agent će vam prije saradnje dati tačan obračun i sve uslove.";
    } else if (/prodati|prodaja|procjen|vrijednost/.test(q)) {
      answer = "Za pripremu prodaje potrebni su lokacija, vrsta nekretnine, površina, stanje i osnovna dokumentacija. Agent Arhiplusa može pregledati podatke i dogovoriti procjenu.";
    } else {
      answer = "Hvala na pitanju. Mogu pomoći oko aktivnih oglasa, kupovine, prodaje i kontakta s agencijom. Za specifičan slučaj ostavite kontakt podatke ili zatražite da vam se javi agent. " + agencyFacts;
    }
    return NextResponse.json({ answer, mode: "basic" });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Greška asistenta." }, { status: 500 });
  }
}
