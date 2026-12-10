# Globalno istraživanje portala, CRM-ova i medijskih alata
Pregled: 10.12.2026. Istraživanje identifikuje platforme i mogućnosti; ne znači da Arhiplus ima ugovor ili API pristup.

## Preporuka za Arhiplus
Napraviti centralni CRM kao izvor istine, zatim ga povezivati adapterima. Prioritet: OLX.ba, Indomio, vlastiti web + GoHome indeksiranje, Doma.ba feed, e-mail/WhatsApp/Meta lead intake, Pedra foto/video API. Za premium nekretnine dodati Matterport/360. Kanonski model uskladiti s RESO Data Dictionary 2.1 / RCF, a za evropske feedove podržati OpenImmo XML.

## BiH i region
| Portal | Potvrđena informacija | Odluka |
|---|---|---|
| OLX.ba | Postoji API dokumentacija i partnerski integratori; OLX navodi vanjske partnere za integracije. | Pribaviti partner route, ugovor i testne kredencijale. |
| Indomio | Dokumentovan REST/XML servis za slanje pojedinačnih oglasa, uz testnu agenciju preko podrške. | Pribaviti testni nalog i testirati create/update/unpublish. |
| GoHome | Agencija može prijaviti web-stranicu da GoHome indeksira oglase; navodi izvore/portale koje prati. | Napraviti kvalitetan javni katalog i prijaviti arhiplusnekretnine.com. |
| Doma.ba | Dokumentovan XML/CSV import za agencije, mapiranje polja, probni uvoz i interval sinhronizacije. | Pribaviti feed specifikaciju i testni import. |
| Nekretnine.ba | GoHome ga navodi kao preporučeni izvor, ali službeni API/feed nije potvrđen u ovom pregledu. | Tražiti direktnu specifikaciju. |
| BH Nekretnine | Službeni API/feed nije potvrđen u ovom pregledu. | Tražiti direktnu specifikaciju. |
| Market.ba, Imovina.ba, Realitica, Nekretnine365, Centar-nekretnina, Webnekretnine | GoHome ih navodi među izvorima koje preporučuje/indeksira. | Kandidati; potvrditi prava, feed i komercijalne uslove. |
| Njuškalo, Crozilla, 4zida, Nekretnine.rs, Estitor, Nepremicnine.net | Regionalni portali za kasniji talas. | Provjeriti zasebne ugovore i feedove. |

Lokalni izvori:
- OLX API: https://api-documentation.olx.ba/ i https://api-documentation.olx.ba/partners
- Indomio: https://feed.indomio.com/docs/nrs/in/get-start
- GoHome: https://www.gohome.ba/prijava-stranice
- Doma.ba: https://doma.ba/pomoc/agenti

## Međunarodni portali
Njemačka: ImmobilienScout24, Immowelt, Immonet. Austrija: willhaben, ImmoScout24.at. Švicarska: Homegate, ImmoScout24.ch, Newhome. UK: Rightmove, Zoopla, OnTheMarket, PrimeLocation. Irska: Daft.ie, MyHome.ie. Španija: Idealista, Fotocasa, Habitaclia. Portugal: Idealista, Imovirtual, Casa Sapo. Italija: Immobiliare.it, Idealista, Casa.it. Francuska: SeLoger, Leboncoin, Bien'ici. Nizozemska: Funda, Pararius. Belgija: Immoweb, Zimmo. Poljska: Otodom, Morizon. Nordics: Hemnet, Booli, Finn.no. SAD: Zillow, Realtor.com, Redfin, Homes.com. Kanada: Realtor.ca. Australija: realestate.com.au, Domain, Allhomes. UAE: Bayut, Property Finder, Dubizzle. Singapur/Malezija/Indonezija: PropertyGuru, 99.co, iProperty. Kina/prekogranično: Juwai i međunarodni portali.

Nije potvrđen API samo zato što je portal naveden. Primjer evropskog pregleda: Rightmove je upload feed, Zoopla javni API je ugašen, Daft.ie i Idealista daju pristup po prijavi, ImmoScout24 traži poslovni ugovor. Svaki portal mora proći vlastiti test i provjeru prava.

## CRM platforme — funkcije koje treba preuzeti
| Platforma | Ideje/funkcije |
|---|---|
| Follow Up Boss | Lead routing, action plans, brz prvi odgovor, nurture kampanje, dnevne liste poziva, closing plan. |
| Propertybase / Salesforce | Kontakti, listing, inquiry-to-listing matching, ponude, closing, izvještaji, portal distribucija. |
| Reapit | End-to-end rad agencije, portal integracije, API, data migration, onboarding. |
| Lofty / BoldTrail | Lead nurturing, marketing automation i agent productivity. |
| HubSpot / Zoho / Pipedrive | Workflow, segmentacija, pipeline, e-mail, izvještaji i API ekosistem; potrebna nekretninska prilagodba. |
| Frappe CRM | Otvorena prilagodljiva CRM osnova; kandidat za lokalni pilot, ne konačni izbor bez testiranja. |

Obavezno preuzeti: omnichannel lead intake, automatsku dodjelu, SLA/speed-to-lead, akcione planove, historiju komunikacije, deduplikaciju, matching, saved searches, closing checklist, owner reports, agent scorecards i razlog izgubljenog upita.

CRM izvori:
- Follow Up Boss action plans: https://help.followupboss.com/hc/en-us/articles/4420145417495-Recommended-Action-Plans
- Follow Up Boss lead conversion: https://help.followupboss.com/hc/en-us/articles/1500008556061-How-to-Convert-Your-Paid-Internet-Leads
- Propertybase portals: https://help.propertybase.com/hc/en-us/articles/203757446-Portal-Integration-Overview
- Propertybase lead capture: https://help.propertybase.com/hc/en-us/articles/203549676-Capturing-Leads-from-Portals
- Reapit: https://www.reapit.com/platform
- HubSpot workflows: https://knowledge.hubspot.com/get-started/automate-your-processes

## Foto, video, 3D, tlocrti i 360
| Alat | Namjena | Predložena uloga |
|---|---|---|
| Pedra AI | REST API: photo enhance, perspective, virtual staging, remove object, video, reels, voiceover, floor plan, virtual tour, social posts. | Prvi kandidat za API pilot. |
| Matterport | 3D digital twins, dollhouse, interaktivne ture i mjere. | Premium nekretnine. |
| BoxBrownie | Foto obrada, virtual staging, tlocrti. | Kandidat za vanjsku uslugu; API/white-label provjeriti. |
| CubiCasa | Mobilno snimanje i tlocrti. | Brzi tlocrtni workflow. |
| iGUIDE | 3D ture, tlocrti i mjerenja. | Tačnija premium dokumentacija. |
| CloudPano | 360 virtual tours. | Jednostavnije ture; API/white-label provjeriti. |
| Canva / CapCut | Brendirani vizuali i ručna video montaža. | Marketing alati, ne backend konektori bez službenog API-ja. |

Pedra dokumentacija: https://pedra.ai/api-documentation  
Matterport: https://matterport.com/industries/real-estate  
BoxBrownie: https://www.boxbrownie.com/  
CubiCasa: https://www.cubi.casa/  
iGUIDE: https://www.iguide.com/  
CloudPano: https://www.cloudpano.com/

Virtual staging, uklanjanje namještaja, sky replacement i renderi moraju biti označeni kao ilustrativni; originali ostaju nepromijenjeni.

## Standardi
- RESO Web API i Data Dictionary 2.1: standardna polja i resursi za nekretnine, medije, agente, urede i događaje. DD 2.1 je odobren 05.10.2026. i trenutni je standard za RESO certifikaciju.
- RESO Common Format: API-agnostički JSON format usklađen s Data Dictionary.
- OpenImmo XML: evropski feed adapter.
- Interni canonical model: Arhiplus je izvor istine; portali dobijaju zasebno mapiranje, eksterni ID, status i sync historiju.

Izvori:
- https://www.reso.org/reso-web-api/
- https://dd.reso.org/
- https://dd.reso.org/DD2.1/about/
- https://www.reso.org/knowledge-base/reso-common-format-faq/
- https://transport.reso.org/
- https://www.openimmo.de/

## Redoslijed
1. OLX, Indomio, GoHome, Doma.ba.
2. Vlastiti web katalog, SEO lokacijske stranice i lead intake.
3. WhatsApp Business, e-mail i Meta lead forms.
4. Pedra pilot na 10 odobrenih fotografija/nekretnina; porediti kvalitet, trošak i vrijeme.
5. Matterport/360 pilot za premium oglase.
6. Regionalni i globalni portali prema potražnji.
7. RESO/RCF i OpenImmo adapteri.

Ne koristiti scraping, ne izlagati API ključeve browseru, ne objavljivati bez ljudskog odobrenja i ne slati lične dokumente vanjskim AI servisima.


## Šta konkurentski sistemi imaju, a ARHIPLUS OS još nema

Ovo je razlika između tržišnih proizvoda i stvarnog stanja repozitorija na dan 10.12.2026. Funkcija opisana u specifikaciji nije implementirana.

| Tržišna funkcija | Šta nude | Naše stvarno stanje | Prioritet |
|---|---|---|---|
| Follow Up Boss — speed-to-lead | Brza obrada internet upita, automatska dodjela, action plans i follow-up. | Nema aktivnog inboxa, SLA tajmera, automatske dodjele ni kampanja. | P0 |
| Propertybase/Salesforce — portal lead capture | Uvoz leadova s portala i povezivanje s kontaktom, oglasom i agentom. | Nema konektora ni stvarnih portal leadova. | P0 |
| Reapit — agency operations | Integrisani tok rada agencije, listing/portal ekosistem i API. | Nema kompletne aplikacije ni produkcijskog toka od naloga do prodaje. | P0 |
| HubSpot/Zoho — workflow engine | Okidači, uslovi, dodjela, podsjetnici, eskalacije i praćenje. | Activepieces je konfiguracijski plan; nije povezan s CRM-om. | P0 |
| Pedra — media studio | AI obrada fotografija, virtual staging, video, 360 ture, tlocrti i društvene objave. | Nema upload pipeline-a, media editor UI-ja ni Pedra povezivanja. | P1 |
| Matterport/iGUIDE/CubiCasa | 3D/360 ture, tlocrti i mjerenja uz odgovarajuće snimanje. | Nema 3D/360 snimanja ni generisanja tlocrta. | P1 |
| Modern CRM — matching | Povezivanje kriterija kupca s ponudom, saved searches i preporuke. | Specifikacija i šema postoje; algoritam i UI ne postoje. | P1 |
| Owner reporting | Izvještaji vlasniku o upitima, obilascima, ponudama i marketingu. | Nema automatskih izvještaja ni vlasničkog portala. | P1 |
| Listing syndication | Jedan izvor oglasa, mapiranje polja, eksterni ID, status, greške i retry. | Nema stvarnog slanja oglasa; postoji samo plan konektora. | P0 |
| Transaction closing | Checkliste za ponudu, notara, uplatu, proviziju, primopredaju i arhivu. | Entiteti i specifikacije postoje; workflow UI ne postoji. | P1 |
| Agency analytics | Izvori leadova, response time, conversion, starost oglasa, učinak agenata. | Nema izračuna iz stvarnih podataka. | P2 |

### Šta treba dodati u ARHIPLUS OS

1. Centralni inbox za web, e-mail, OLX/portale, WhatsApp Business i Meta leadove; svaki upit dobija izvor, vrijeme, kontakt, nekretninu, agenta i SLA.
2. Lead router po području, tipu nekretnine, opterećenju agenta i radnom vremenu, uz ručno preuzimanje i eskalaciju.
3. Action plans nakon upita, poziva, obilaska, ponude, isteka ugovora i propuštenog kontakta.
4. Property dossier: vlasnici/suvlasnici, dokazi, katastarski podaci, mjerenja, mediji, historija cijena, nalozi, objave i aktivnosti.
5. Buyer matching s tvrdim i ponderisanim kriterijima, objašnjenjem podudaranja i nepoznatim podacima.
6. Owner reporting: odobreni PDF/e-mail izvještaji bez identiteta kupaca i internih bilješki.
7. Media Studio: originali, batch obrada, AI korekcije, staging, video 9:16/16:9, voiceover, titlovi, tlocrti, 360/3D i QR.
8. Portal publishing control tower: kanal-specifična polja, eksterni ID, status sinhronizacije, log, retry i ručni export fallback.
9. Closing room: ponude/protuponude, odobrenja, notarski/finansijski checklist, provizija i primopredaja.
10. Management cockpit: dnevni pregled, SLA, pipeline, listing age, agent workload, conversion i finansijski pipeline.

### Portal integracije — potvrđeni status

- OLX.ba objavljuje API dokumentaciju i listu eksternih integratora; direktan pristup i komercijalni uslovi moraju se potvrditi za Arhiplus.
- Indomio dokumentuje REST/XML sinhronizaciju pojedinačnih oglasa gotovo u realnom vremenu; testne kredencijale daje podrška.
- GoHome je pretraživač/indeksator portala i agencijskih stranica; prioritet je kvalitetan javni katalog i prijava stranice, ne pretpostavljeni upload API.
- Pedra javno prikazuje API/medijske funkcije i pretplatničke limite; prije plaćanja treba pilot i provjera API scope-a, cijene i obrade podataka.

### Izvori

- Follow Up Boss: https://help.followupboss.com/hc/en-us/articles/4420145417495-Recommended-Action-Plans
- Propertybase portal integrations: https://help.propertybase.com/hc/en-us/articles/203757446-Portal-Integration-Overview
- Propertybase lead capture: https://help.propertybase.com/hc/en-us/articles/203549676-Capturing-Leads-from-Portals
- Reapit: https://www.reapit.com/platform
- HubSpot workflows: https://knowledge.hubspot.com/get-started/automate-your-processes
- OLX API partners: https://api-documentation.olx.ba/partners
- Indomio REST/XML: https://feed.indomio.com/docs/igr/in/get-start
- Pedra: https://pedra.ai/ and https://pedra.ai/api-documentation
- Matterport: https://matterport.com/industries/real-estate

Ovo je komparativni pregled javno dokumentovanih funkcija i relevantnih platformi, ne tvrdnja da je pregledan svaki softver ili portal na svijetu. API pristup i komercijalni uslovi moraju se potvrditi prije izrade konektora.
