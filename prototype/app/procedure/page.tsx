"use client";
import { useState } from "react";

const sections = [
{title:"1. Prvi kontakt i otvaranje predmeta",steps:[
"Odmah evidentirati datum i vrijeme, ime i prezime, telefon/e-mail, kanal dolaska (telefon, web, OLX, portal, preporuka, društvene mreže), razlog javljanja i traženu uslugu.",
"Provjeriti postoji li već kontakt po telefonu ili e-mailu. Ne praviti duplikat; dopuniti postojeći dosje.",
"Otvoriti lead/predmet, dodijeliti odgovornog agenta i unijeti sljedeći konkretan korak s rokom. Lead bez sljedeće radnje ne smije ostati otvoren.",
"Razlikovati kupca, prodavca/vlasnika, zakupodavca, zakupca i drugu ulogu. Ne prikupljati JMBG ili kopije dokumenata bez jasne svrhe i ovlaštenog pristupa.",
"Klijentu objasniti ulogu agencije, obim usluge, način komunikacije i da agent ne garantuje ishod transakcije."
]},
{title:"2. Prijem nekretnine od vlasnika",steps:[
"Identifikovati nalogodavca i utvrditi da li je vlasnik, suvlasnik, punomoćnik ili ovlašteni zastupnik pravnog lica.",
"Pribaviti dokaz identiteta i provjeriti ovlaštenje za zastupanje. Kod punomoćnika pregledati punomoć i njen obim/važenje; kod pravnog lica provjeriti registraciju i ovlaštenu osobu.",
"Pribaviti aktuelni zemljišnoknjižni izvadak i uporediti vlasnika, suvlasničke udjele, opis i oznake nekretnine. Uporediti katastar/posjedovni list i identifikaciju parcele gdje je potrebno.",
"Zabilježiti hipoteke, zabilježbe, zabrane, sporove, služnosti, zakup, prava trećih, neusklađenost katastra i zemljišne knjige i druge poznate rizike. Ne prećutkivati nedostatke.",
"Za suvlasništvo pribaviti potrebne saglasnosti/ovlaštenja svih lica koja moraju učestvovati. Posebno provjeriti bračnu stečevinu i saglasnost bračnog partnera kada je pravno potrebna.",
"Za kuću/objekat prikupiti raspoložive građevinske, upotrebne i druge dozvole ili dokumente o statusu objekta. Za zemljište provjeriti plansku namjenu i uslove korištenja.",
"Na licu mjesta pregledati stanje, površinu, spratnost, raspored, priključke, grijanje, pristup, opremu i vidljive nedostatke. Razlikovati podatke iz isprava od izjave vlasnika i vlastitog opažanja.",
"Unijeti sve činjenice u dosje s izvorom i statusom provjere: dokument, izjava vlasnika, vizuelni pregled ili nepotvrđeno. Nikad ne označiti nepotvrđeno kao provjereno."
]},
{title:"3. AML/KYC – obavezna interna kontrola",steps:[
"Prije uspostavljanja poslovnog odnosa provjeriti da li Arhiplus i konkretna transakcija potpadaju pod obaveze Zakona o sprečavanju pranja novca i finansiranja terorističkih aktivnosti BiH. Posrednici u prometu nekretnina obuhvaćeni su za kupoprodaju; za zakup provjeriti zakonski prag mjesečne najamnine od 20.000 KM.",
"Identifikovati stranku na osnovu važećeg i pouzdanog izvora. Evidentirati vrstu dokumenta, izdavaoca, broj i datume samo u ograničenom AML/KYC dosjeu; ne slati kopije kroz privatne poruke.",
"Kada je stranka pravno lice, utvrditi identitet pravnog lica, zastupnika i stvarnog vlasnika prema zakonskim kriterijima. Razumjeti vlasničku/kontrolnu strukturu i sačuvati dokaz izvora provjere.",
"Utvrditi svrhu i prirodu odnosa, očekivanu transakciju, djelatnost/izvor sredstava kada je primjenjivo i da li neko postupa ili plaća za treće lice.",
"Provesti procjenu rizika stranke i transakcije. Provjeriti PEP status i relevantne sankcijske liste prema važećem internom postupku; sačuvati datum, izvor i rezultat provjere. Sama kućica u CRM-u nije dokaz provjere.",
"Kod PEP-a, visokog rizika, složene vlasničke strukture, neuobičajene cijene/načina plaćanja, trećih platiša, visokorizičnih država ili nesaglasnosti podataka odmah obustaviti samostalno odlučivanje i eskalirati ovlaštenom licu.",
"Ako se identitet ili stvarni vlasnik ne mogu pouzdano utvrditi, ne nastavljati poslovni odnos/transakciju bez odluke ovlaštenog lica u skladu sa zakonom.",
"Agent ne odlučuje samostalno o slanju prijave FOO-u. Sumnju odmah i povjerljivo prijavljuje internom ovlaštenom licu; ovlašteno lice procjenjuje zakonsku obavezu i rok prijave. Zabranjeno je obavijestiti klijenta o internoj sumnji ili prijavi (zabrana tipping-off).",
"AML podaci su povjerljivi, dostupni samo ovlaštenim licima, s audit tragom. Čuvati ih onoliko koliko nalažu važeći propisi; po isteku roka provesti sigurno brisanje, osim ako postoji zakonita zabrana brisanja."
]},
{title:"4. Ugovor o posredovanju i otvaranje naloga",steps:[
"Ne oglašavati i ne obavljati posredovanje prije zaključenja pisanog ugovora o posredovanju ili valjanog ugovora o potposredovanju.",
"U ugovor unijeti tačne podatke posrednika i registarski broj, nalogodavca, predmet i vrstu posla, naknadu i moguće dodatne troškove. Ugovor zaključiti na određeno vrijeme.",
"Arhiplusova trenutna naknada za obični i ekskluzivni nalog je 3% + PDV. Ne primjenjivati stare stope niti buduće predložene stope. Svaku posebnu osnovicu/izuzetak mora odobriti uprava i unijeti u pisani ugovor.",
"Ekskluzivni nalog označiti samo uz izričit dogovor. Agent mora posebno objasniti značenje i pravne posljedice ekskluzivnosti i evidentirati da je upozorenje dato.",
"Unijeti datum početka i završetka, odgovornog agenta, proviziju, uslove otkaza i dogovorene dodatne troškove. Kopiju potpisanog ugovora predati nalogodavcu i pohraniti u dosje.",
"Provjeriti da je predmet evidentiran u registru posredovanja i da su podaci dovoljni za zakonsku evidenciju: nalogodavac, vrsta posla i nekretnine, lokacija, tehnički podaci, cijena, ishod i naknada."
]},
{title:"5. Priprema i oglašavanje",steps:[
"Prije oglasa provjeriti da je ugovor aktivan, da postoji pravo oglašavanja i da je vlasnik odobrio cijenu, opis, fotografije i kanale.",
"Provjeriti tačnost površine, lokacije, spratnosti, strukture, stanja, grijanja, priključaka, vlasničkih podataka i pravnog statusa. Nepoznate podatke označiti kao neprovjerene ili izostaviti.",
"Fotografisati i snimati uz dozvolu. Ukloniti lične dokumente, fotografije porodice, registarske oznake i druge privatne detalje. Ne manipulisati fotografijama tako da mijenjaju stvarno stanje; AI izmjene jasno označiti kada mogu uticati na percepciju.",
"Oglas mora sadržavati firmu posrednika i registarski broj, cijenu (osim ako je drugačije dogovoreno), lokaciju, površinu i strukturu, u skladu sa zakonom.",
"Objavljivati samo na odobrenim kanalima i voditi evidenciju portala, datuma, linka, statusa i troška. Ako portal nema integraciju/API, agent objavljuje ručno i unosi dokaz/link; sistem ne smije prikazivati lažnu automatsku objavu.",
"Sačuvati odobrenu verziju oglasa, fotografije, saglasnost vlasnika, datum objave i svaku izmjenu cijene/opisa."
]},
{title:"6. Rad s kupcem i povezivanje nekretnina",steps:[
"Utvrditi potrebe kupca: lokacije, tip, budžet, površina, sobe, stanje, rok kupovine, način finansiranja i obavezni/isključujući kriteriji.",
"Otvoriti Buyer Requirement i povezati ga s kontaktom. Svaku promjenu budžeta ili kriterija datirati.",
"Prije slanja oglasa provjeriti da je nekretnina aktivna, dostupna, da cijena nije zastarjela i da su ključne činjenice potvrđene.",
"Ne slati lične podatke vlasnika, adresu koja nije odobrena za dijeljenje ili dokumente s povjerljivim podacima. Evidentirati koje nekretnine i kada su poslane.",
"Ne obećavati kredit, pravni status, dozvole, rokove ili prinos bez dokaza. Kupca uputiti da finansiranje, pravnu i tehničku provjeru obavi kod nadležnih stručnjaka."
]},
{title:"7. Organizacija obilaska",steps:[
"Dogovoriti termin s vlasnikom/ovlaštenim licem i kupcem; termin je samo zahtjev dok ga agent ručno ne potvrdi.",
"Prije obilaska provjeriti identitet i kontakt učesnika, adresu/način ulaska i da li postoje posebne upute vlasnika.",
"Unijeti termin, učesnike, agenta, status REQUESTED/CONFIRMED/COMPLETED i rezultat. Ne označavati zahtjev kao potvrđen bez saglasnosti obje strane.",
"Na obilasku prikazati činjenice i poznate nedostatke, ne izmišljati karakteristike i ne davati pravne garancije.",
"Nakon obilaska unijeti povratnu informaciju, interes, pitanja, primjedbe, eventualnu ponudu i sljedeći korak. Vlasniku poslati izvještaj u skladu s dogovorom.",
"Ključeve i pristup nekretnini kontrolisati; nikada ne ostavljati ključeve ili pristupne kodove neovlaštenim licima."
]},
{title:"8. Ponude i pregovori",steps:[
"Svaku ponudu evidentirati pisano: kupac, nekretnina, iznos, datum, rok važenja, način plaćanja, uslovi, kapara i posebne odredbe.",
"Ponudu bez odlaganja dostaviti nalogodavcu i evidentirati kada je i kako dostavljena. Agent ne prihvata ponudu u ime vlasnika bez izričitog ovlaštenja.",
"Protivponudu, odbijanje ili prihvatanje evidentirati kao zaseban korak s datumom i dokazom komunikacije.",
"Ne primati novac na privatni račun i ne rukovati kaparom bez formalnog pisanog ovlaštenja i procedure uprave/notara.",
"Prije dogovora o zaključenju posla provjeriti AML status, identitet učesnika, ovlaštenja i dokumentaciju te eskalirati svaku nesaglasnost."
]},
{title:"9. Zaključenje posla, naknada i primopredaja",steps:[
"Pripremiti notarski paket: ugovor o posredovanju, identifikaciju stranaka, vlasničke i katastarske isprave, saglasnosti/punomoći, evidenciju tereta, ponudu/prihvat i relevantnu komunikaciju.",
"Notaru dostaviti samo dokumente potrebne za predmet, putem sigurnog kanala i uz odgovarajući pravni osnov. Notar/advokat potvrđuje podobnost isprava i konačni tekst ugovora.",
"Zabilježiti datum predugovora i glavnog ugovora. Naknada se obračunava prema potpisanom ugovoru i zakonu; po važećem pravilu zakonsko pravo nastaje zaključenjem ugovora, osim ako je valjano ugovoreno na predugovoru.",
"Izdati fakturu i fiskalni račun u skladu s propisima. Ne naplaćivati unaprijed prije nastanka prava na naknadu.",
"Napraviti zapisnik o primopredaji: datum, stanje, ključevi, brojila, oprema, dokumenti, primjedbe i potpisi.",
"Zatvoriti lead i nalog tek nakon evidentiranja ishoda, cijene, provizije, dokumentacije, računa i primopredaje. Sačuvati audit trag."
]},
{title:"10. Lični podaci, komunikacija i sigurnost",steps:[
"Prikupljati samo podatke potrebne za određenu svrhu i pravni osnov. Marketinška saglasnost je odvojena i dobrovoljna.",
"Ne slati lične karte, JMBG, ugovore, AML podatke ili povjerljive dokumente preko privatnih naloga ili nezaštićenih grupa.",
"Koristiti službene korisničke račune, jake lozinke i MFA gdje je dostupno. Ne dijeliti naloge; odmah prijaviti izgubljen uređaj, pogrešno poslan dokument ili sumnju na neovlašten pristup.",
"Poštovati zahtjeve za pristup, ispravku, brisanje, ograničenje ili prigovor i proslijediti ih odgovornom licu. Ne brisati zakonski obavezne evidencije bez odobrenja.",
"Svaki poziv, e-mail, poruku, sastanak, ponudu i važnu odluku evidentirati u CRM-u sa datumom i sažetkom."
]},
{title:"11. Zabranjene radnje i obavezna eskalacija",steps:[
"Zabranjeno je oglašavati bez važećeg ugovora, prikazivati netačnu cijenu/površinu, skrivati poznate nedostatke ili lažno označiti podatak kao provjeren.",
"Zabranjeno je potpisivati ugovore u ime klijenta bez ovlaštenja, obećavati pravni ishod, primati privatno novac ili mijenjati proviziju bez odobrenja.",
"Zabranjeno je dijeliti lične/AML podatke, otkrivati internu sumnju ili upozoravati klijenta na moguću prijavu FOO-u.",
"Odmah eskalirati: neslaganje vlasništva, sumnjiva ili falsifikovana isprava, nejasna punomoć, suvlasnički spor, PEP/sankcijski pogodak, neuobičajena transakcija, pritisak da se zaobiđe procedura, povreda podataka ili pritužba klijenta.",
"Uprava/ovlašteno lice donosi odluku o nastavku, odbijanju, dodatnoj provjeri i zakonskom izvještavanju. Agent bilježi da je eskalirao, ali ne mijenja ili uklanja povjerljive zapise."
]}
];

export default function AgentProcedures(){
 const [open,setOpen]=useState(0);
 return <main className="main" style={{maxWidth:1200,margin:"0 auto"}}>
 <header className="topbar"><div><div className="eyebrow">ARHIPLUS OS / INTERNI STANDARDI</div><h1>Pravila i procedure za agente</h1><p>Obavezni operativni postupak od prvog kontakta do zaključenja posla.</p></div><a href="/" className="soft">← Radni prostor</a></header>
 <div className="notice"><b>Obavezno:</b> Agent je dužan pratiti ove korake i evidentirati rad u CRM-u. Ako postoji sumnja, nedostatak dokumentacije ili neslaganje podataka, predmet se zaustavlja i eskalira upravi/ovlaštenom licu. Ovaj interni priručnik mora odobriti uprava i pravno uskladiti prije formalnog usvajanja.</div>
 <section className="panel"><div className="panel-head"><div><h2>Kontrolna lista rada</h2><p>{sections.length} faza poslovnog procesa</p></div><button className="soft" onClick={()=>window.print()}>Štampaj priručnik</button></div>
 {sections.map((s,i)=><article key={s.title} className="dossier-block"><button onClick={()=>setOpen(open===i?-1:i)} style={{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center",border:0,background:"transparent",padding:"8px 0",textAlign:"left",color:"#0b1f3a",fontWeight:800,fontSize:14}}><span>{s.title}</span><span>{open===i?"−":"+"}</span></button>{open===i&&<ol style={{paddingLeft:22,lineHeight:1.75,color:"#42536a",fontSize:12}}>{s.steps.map((step,n)=><li key={n} style={{padding:"5px 0"}}>{step}</li>)}</ol>}</article>)}
 </section>
 <section className="panel"><h2>Pravni i službeni izvori</h2><ul style={{lineHeight:2,fontSize:12}}>
 <li><a href="https://www.fbihvlada.gov.ba/bosanski/zakoni/2021/Zakoni/19bosanski.htm" target="_blank" rel="noreferrer">Zakon o posredovanju u prometu nekretnina FBiH – 75/21</a></li>
 <li><a href="https://fmt.gov.ba/dokumenti/zapis/zakon-o-posredovanju-u-prometu-nekretnina-sluzbene-novine-fbih-75-21/datoteka" target="_blank" rel="noreferrer">Službeni tekst Zakona – posebno čl. 15–23 i 26–27</a></li>
 <li><a href="https://fuzip.gov.ba/obaveze-u-oblasti-sprecavanja-pranja-novca-upitnik-za-posrednike-u-prometu-nekretninama/" target="_blank" rel="noreferrer">FUZIP – upitnik i obaveze posrednika u prometu nekretninama (8.10.2026.)</a></li>
 <li><a href="https://fuzip.gov.ba/obavjestenje-poslovnim-subjektima-iz-nefinansijskog-sektora-u-vezi-sa-provodenjem-zakona-o-sprecavanju-pranja-novca-i-finansiranja-teroristickih-aktivnosti/" target="_blank" rel="noreferrer">FUZIP – provođenje Zakona o sprečavanju pranja novca</a></li>
 <li><a href="https://bhas.gov.ba/data/Dokumenti/pdf/Zakon_o_zastiti_licnih_podataka_12-25_BS.pdf" target="_blank" rel="noreferrer">Zakon o zaštiti ličnih podataka BiH – 12/25</a></li>
 </ul><p className="hint">Pravni izvori se mogu mijenjati. Uprava mora periodično provjeravati izmjene propisa, podzakonske akte, smjernice i upute nadležnih organa.</p></section>
 <footer className="prep-footer">ARHIPLUS OS · Interni priručnik za agente · Verzija 1.0 · Čeka odobrenje uprave i pravnu provjeru.</footer>
 </main>
}
