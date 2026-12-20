import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission, currentUser } from "@/lib/auth";

const esc = (v: unknown) => String(v ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]!));
const date = (v: Date | string | null | undefined) => v ? new Date(v).toLocaleDateString("bs-BA") : "________________";
const money = (v: unknown) => v == null ? "________________" : new Intl.NumberFormat("bs-BA",{style:"currency",currency:"BAM",maximumFractionDigits:2}).format(Number(v));

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requirePermission("rokovi_ugovora");
    const { id } = await params;
    const m = await prisma.mandate.findUnique({
      where: { id },
      include: {
        contact: { include: { channels: true } },
        property: { include: { owners: { include: { contact: true } } } }
      }
    });
    if (!m) return new NextResponse("Nalog nije pronađen.", { status: 404 });
    const c = m.contact, p = m.property;
    const phone = c.channels.find(x => x.kind === "PHONE")?.value || "";
    const email = c.channels.find(x => x.kind === "EMAIL")?.value || "";
    const exclusive = m.exclusive;
    const sale = String(p.transactionType).toUpperCase() === "SALE";
    const type = sale ? "PRODAJA" : "ZAKUP / IZNAJMLJIVANJE";
    const fee = Number(m.commissionPct);
    const vat = Number(m.vatPct);
    const total = (fee * (1 + vat / 100)).toFixed(2);
    const address = [p.address,p.locality,p.city].filter(Boolean).join(", ");
    const ownerNames = p.owners.map(o => o.contact.displayName).join(", ");
    const html = `<!doctype html><html lang="bs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ugovor ${esc(m.contractNumber)} – Arhiplus</title>
<style>
@page{size:A4;margin:18mm 17mm}*{box-sizing:border-box}body{font:11pt/1.55 Georgia,serif;color:#172333;margin:0}.toolbar{font:13px Arial,sans-serif;background:#0b1f3a;color:white;padding:12px 18px;display:flex;justify-content:space-between;align-items:center;position:sticky;top:0}.toolbar button{background:#c8a96a;border:0;border-radius:5px;padding:9px 14px;font-weight:bold;cursor:pointer}.sheet{max-width:850px;margin:25px auto;padding:20px 45px 50px}.brand{font:700 19px Arial,sans-serif;letter-spacing:2px;color:#0b1f3a}.brand small{display:block;font-size:9px;color:#9a7a40;letter-spacing:3px;margin-top:3px}.meta{text-align:right;font-size:10pt}.rule{border:0;border-top:2px solid #c8a96a;margin:18px 0 25px}h1{text-align:center;font:bold 17pt Arial,sans-serif;letter-spacing:.5px;margin:20px 0 5px;color:#0b1f3a}h2{font:bold 11pt Arial,sans-serif;color:#0b1f3a;margin:20px 0 7px}p{margin:6px 0;text-align:justify}.parties{border:1px solid #cbd3dc;padding:12px 15px;margin:15px 0}.fill{border-bottom:1px dotted #65758a;display:inline-block;min-width:150px;min-height:18px}.warning{border:1px solid #c8a96a;background:#fbf8f1;padding:10px 12px;font:10pt Arial,sans-serif;margin:18px 0}.sign{display:grid;grid-template-columns:1fr 1fr;gap:45px;margin-top:45px}.sign div{text-align:center;border-top:1px solid #25364a;padding-top:8px;min-height:60px}.foot{margin-top:28px;border-top:1px solid #ccd4de;padding-top:8px;font:9pt Arial,sans-serif;color:#5b6878}@media print{.toolbar{display:none}.sheet{margin:0 auto;padding:0;max-width:none}.warning{break-inside:avoid}}
</style></head><body><div class="toolbar"><span>ARHIPLUS OS · Radni nacrt ugovora · ${esc(m.contractNumber)}</span><button onclick="window.print()">Štampaj / Sačuvaj kao PDF</button></div><main class="sheet">
<div class="brand">ARHIPLUS<small>IMMOBILIER · MOSTAR</small></div><div class="meta">Broj: <b>${esc(m.contractNumber)}</b><br>Datum: <b>${date(new Date())}</b></div><hr class="rule">
<h1>UGOVOR O POSREDOVANJU U PROMETU NEKRETNINA</h1><p style="text-align:center"><b>Predmet posredovanja: ${type}</b></p>
<p>Zaključen u Mostaru između:</p>
<div class="parties"><b>1. POSREDNIK:</b> Arhiplus d.o.o. Mostar, poslovna adresa Kralja Tvrtka 3, Mostar, upisan u Registar posrednika pod brojem 133/2023, e-mail: arhiplus.nekretnine@gmail.com, kojeg zastupa ovlašteno lice: <span class="fill">________________________</span>, u daljem tekstu: Posrednik.</div>
<div class="parties"><b>2. NALOGODAVAC:</b> ${esc(c.displayName)}, adresa/prebivalište: <span class="fill">${esc(c.address || c.city || "________________________")}</span>, JMBG/ID broj: <span class="fill">________________________</span>, dokument i organ izdavanja: <span class="fill">________________________</span>, telefon: <span class="fill">${esc(phone || "________________")}</span>, e-mail: <span class="fill">${esc(email || "________________")}</span>, u daljem tekstu: Nalogodavac.</div>
<h2>Član 1. – Predmet ugovora</h2>
<p>Posrednik se obavezuje da će nastojati pronaći i dovesti u vezu Nalogodavca sa trećim licem radi pregovora i zaključenja pravnog posla čiji je predmet nekretnina opisana u ovom ugovoru, a Nalogodavac se obavezuje isplatiti ugovorenu posredničku naknadu ako posredovani pravni posao bude zaključen, pod uslovima ovog ugovora i važećih propisa.</p>
<p><b>Nekretnina:</b> ${esc(p.title)} (oznaka: ${esc(p.reference)}); vrsta: ${esc(p.propertyType)}; lokacija: ${esc(address || "________________")}; adresa: ${esc(p.address || "________________")}; površina: ${p.areaNetM2 ? esc(p.areaNetM2.toString())+" m²" : "________________"}; zemljište: ${p.landAreaM2 ? esc(p.landAreaM2.toString())+" m²" : "________________"}; katastarska općina: ${esc(p.cadastralMunicipality || "________________")}; parcela: ${esc(p.parcelReference || "________________")}.</p>
<p>Evidentirani vlasnik/ci u dosjeu: ${esc(ownerNames || c.displayName)}. Nalogodavac potvrđuje da je ovlašten raspolagati predmetnom nekretninom, odnosno da će prije zaključenja posla pribaviti sve potrebne saglasnosti i ovlaštenja.</p>
<h2>Član 2. – Poslovi i obaveze Posrednika</h2>
<p>Posrednik će postupati pažnjom dobrog privrednika, u skladu sa pravilima struke, poslovnom etikom i važećim propisima, te naročito:</p>
<ol><li>nastojati pronaći i dovesti u vezu Nalogodavca sa zainteresovanim trećim licima;</li><li>dati objektivno mišljenje o tržišnoj cijeni na osnovu karakteristika nekretnine i raspoloživih tržišnih podataka;</li><li>zatražiti i izvršiti uvid u isprave kojima se dokazuje vlasništvo ili drugo stvarno pravo, te upozoriti Nalogodavca na uočene nedostatke i nejasnoće;</li><li>organizovati predstavljanje i oglašavanje nekretnine na dogovorenim kanalima, tek nakon zaključenja ovog ugovora i odobrenja podataka za oglas;</li><li>omogućiti i koordinirati razgledanje nekretnine uz prethodni dogovor termina;</li><li>posredovati u komunikaciji i pregovorima, ako je to obuhvaćeno dogovorenom uslugom;</li><li>obavijestiti Nalogodavca o okolnostima koje su Posredniku poznate ili mu moraju biti poznate i koje su važne za namjeravani posao;</li><li>čuvati lične podatke i povjerljive informacije u skladu sa zakonom i ovim ugovorom.</li></ol>
<h2>Član 3. – Obaveze Nalogodavca</h2>
<p>Nalogodavac se obavezuje da će Posredniku dati tačne i potpune podatke o nekretnini, predočiti dostupne dokaze vlasništva i druge relevantne isprave, prijaviti sve poznate terete, zabilježbe, sporove, zakupne odnose, nedostatke i prava trećih lica, omogućiti razgledanje u dogovorenim terminima, bez odlaganja prijaviti promjene vlasništva ili drugih bitnih okolnosti, te obavijestiti Posrednika o direktnim kontaktima i pregovorima koji se odnose na predmet posredovanja.</p>
<p>Nalogodavac nije obavezan prihvatiti ponudu niti zaključiti pravni posao sa licem koje je Posrednik pronašao; ugovorne strane postupaju u dobroj vjeri i u skladu sa zakonom.</p>
<h2>Član 4. – Posrednička naknada</h2>
<p>Ugovorena posrednička naknada iznosi <b>${fee.toFixed(2)}% + PDV po stopi ${vat.toFixed(2)}%</b>. Ukupno opterećenje po osnovu naknade iznosi ${total}% obračunske osnovice. Za prodaju se osnovica utvrđuje prema ugovorenoj kupoprodajnoj cijeni. Za zakup se osnovica i način obračuna utvrđuju prema posebnom pisanom dogovoru/cjenovniku koji se prilaže ovom ugovoru.</p>
<p>Pravo na naknadu nastaje zaključenjem glavnog ugovora za koji je Posrednik posredovao, osim ako ugovorne strane izričito i u pisanom obliku ugovore sticanje prava na naknadu zaključenjem predugovora. Naknada se ne plaća unaprijed prije nastanka prava na naknadu. Posrednik izdaje fakturu i fiskalni račun u skladu sa propisima.</p>
<h2>Član 5. – Dodatni troškovi</h2>
<p>Uobičajene radnje posredovanja obuhvaćene su naknadom. Dodatne usluge i troškovi koji prelaze uobičajenu prezentaciju nekretnine mogu se naplatiti samo ako su unaprijed posebno opisani, iznos ili način obračuna naveden i Nalogodavac ih prethodno pisano odobri. U ovom ugovoru nisu ugovoreni drugi automatski ili skriveni troškovi.</p>
<h2>Član 6. – Trajanje ugovora</h2>
<p>Ugovor se zaključuje na određeno vrijeme od <b>${date(m.startDate)}</b> do <b>${date(m.endDate)}</b>. Produženje je moguće pisanim sporazumom ugovornih strana. Ugovor prestaje istekom ugovorenog roka, zaključenjem posredovanog pravnog posla ili pisanim otkazom bilo koje ugovorne strane, u skladu sa zakonom.</p>
<h2>Član 7. – Isključivo ili obično posredovanje</h2>
${exclusive ? `<p>Ugovorne strane izričito ugovaraju <b>ISKLJUČIVO POSREDOVANJE</b>. Nalogodavac se obavezuje da za vrijeme trajanja ovog ugovora neće angažovati drugog posrednika za isti posredovani posao. Posrednik je posebno upozorio Nalogodavca na značenje i pravne posljedice isključivog posredovanja. Ako Nalogodavac tokom trajanja isključivog posredovanja zaključi posao preko drugog posrednika za isti predmet, primjenjuju se posljedice propisane zakonom i ovim ugovorom, uključujući ugovorenu naknadu i samo one dodatne stvarne troškove koji su zakonom dopušteni i dokazani.</p><p>Potvrda posebnog upozorenja: Nalogodavac svojim potpisom potvrđuje da mu je posebno objašnjena klauzula isključivog posredovanja i njene pravne posljedice.</p>` : `<p>Ugovorne strane ugovaraju <b>OBIČNO (NEISKLJUČIVO) POSREDOVANJE</b>. Nalogodavac može angažovati i druge posrednike, uz obavezu da Posrednika obavijesti o okolnostima važnim za ovaj ugovor. Ovaj ugovor ne sadrži obavezu isključivog posredovanja.</p>`}
<h2>Član 8. – Prestanak ugovora i poslovi nakon prestanka</h2>
<p>Nalogodavac može otkazati ugovor u roku od 7 dana od dana potpisivanja bez obaveze plaćanja posebnih troškova. Nakon toga, otkaz se može dostaviti u pisanom obliku u skladu sa zakonom. Nalogodavac nadoknađuje samo troškove koji su posebno, unaprijed i izričito ugovoreni i dokazani; ovim ugovorom nisu ugovoreni automatski dodatni troškovi otkaza. Ako Nalogodavac u roku propisanom zakonom nakon prestanka ugovora zaključi pravni posao koji je posljedica ranijeg posredovanja Posrednika, pravo na naknadu i obim tog prava cijene se prema važećem zakonu, osim ako je dopušteno i pisano ugovoreno drugačije.</p>
<h2>Član 9. – Provjera dokumentacije i pravni status</h2>
<p>Posrednik vrši uvid u dokumentaciju koja mu je predočena i evidentira uočene činjenice. Posredovanje ne predstavlja garanciju pravne valjanosti, potpunosti ili autentičnosti javnih isprava, niti zamjenjuje službenu provjeru zemljišnih knjiga, katastra, organa uprave, notara ili advokata. Konačnu provjeru podobnosti isprava i uslova za prijenos prava vrše nadležni organi i stručna lica u okviru svojih ovlaštenja.</p>
<h2>Član 10. – Zaštita ličnih podataka i povjerljivost</h2>
<p>Posrednik obrađuje lične podatke samo u svrhe predugovornih radnji, izvršenja ovog ugovora, ispunjenja zakonskih obaveza i zaštite pravnih interesa, u obimu koji je nužan. Podaci se mogu dostaviti notarima, bankama, nadležnim organima i drugim primaocima samo kada postoji odgovarajući pravni osnov i u nužnom obimu. Marketing se zasniva na zasebnom pravnom osnovu i nije uslov za posredovanje. Nalogodavac je upoznat da ima prava utvrđena propisima o zaštiti ličnih podataka.</p>
<h2>Član 11. – Završne odredbe</h2>
<p>Na pitanja koja nisu uređena ovim ugovorom primjenjuju se Zakon o posredovanju u prometu nekretnina Federacije BiH, Zakon o obligacionim odnosima i drugi važeći propisi. Izmjene i dopune važe samo ako su sačinjene u pisanom obliku i potpisane od ugovornih strana. Ugovor je sačinjen u dva istovjetna primjerka, po jedan za svaku ugovornu stranu.</p>
<p>Ugovorne strane potvrđuju da su ugovor pročitale, razumjele, da su im objašnjene odredbe i da ga potpisuju slobodnom voljom.</p>
<div class="sign"><div><b>POSREDNIK</b><br>Arhiplus d.o.o. Mostar<br>Ovlašteno lice: ____________________<br>Potpis i pečat</div><div><b>NALOGODAVAC</b><br>${esc(c.displayName)}<br>Potpis: ____________________</div></div>
<div class="warning"><b>STATUS DOKUMENTA: RADNI NACRT ZA PROVJERU.</b> Prije potpisa uprava mora provjeriti identitet i ovlaštenje nalogodavca, registracione podatke posrednika, vlasništvo i podatke o nekretnini, primjenjivost naknade (posebno za zakup), opće uslove poslovanja i sve posebne dogovore. Ovaj dokument ne zamjenjuje pravnu provjeru niti automatski potvrđuje da su ispunjene AML/KYC obaveze.</div>
<div class="foot">Arhiplus d.o.o. Mostar · Kralja Tvrtka 3, Mostar · Registar posrednika: 133/2023 · arhiplus.nekretnine@gmail.com<br>Broj ugovora: ${esc(m.contractNumber)} · Generisano iz Arhiplus OS</div>
</main></body></html>`;
    const actor = await currentUser();
    await prisma.auditLog.create({data:{actorId:actor?.id || m.agentId,action:"MANDATE_CONTRACT_PRINTED",entityType:"Mandate",entityId:m.id,metadata:{contractNumber:m.contractNumber}}});
    return new NextResponse(html,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}});
  } catch (e) {
    return new NextResponse(e instanceof Error ? e.message : "Greška pri izradi ugovora.",{status:400});
  }
}
