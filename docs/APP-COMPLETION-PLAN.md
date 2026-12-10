# Stanje aplikacije i realni završni koraci

## Trenutno stanje
Repozitorij sadrži specifikacije, sheme podataka, konfiguracije lokalnog pilot okruženja i vizuelni HTML prototip. Prototip ima navigaciju i demo prikaz; nije produkcijski CRM niti povezana aplikacija. Nema stvarne server baze, autentifikacije, sigurnih uploadova, aktivnih API konektora ili potvrđenog runtime testa.

## Cilj kompletnog CRM-a
1. Kontakti i organizacije: osobe, kompanije, više uloga, duplikati, saglasnosti, izvori i historija komunikacije.
2. Upiti: prijem iz kanala, dodjela agentu, SLA, pipeline, razlog gubitka, follow-up i automatski podsjetnici.
3. Nekretnine: puna tehnička/komercijalna kartica, vlasnici, lokacija, površine, sadržaji, dokumentovani izvori, status provjere, historija cijena i mediji.
4. Nalozi: ugovori, ekskluzivitet, datumi, provizija, dokumentacija, isteci i obavijesti.
5. Zahtjevi kupaca: kriteriji, budžet, preferencije, matching sa obrazloženjem i praćenje preporuka.
6. Obilasci: zahtjev, potvrda, kalendar, podsjetnik, ishod i povratna informacija.
7. Ponude i prodaje: historija ponuda/protuponuda, uslovi, odobrenja, transakcijski checklist, primopredaja i arhiva.
8. Dokumenti: privatna arhiva, OCR, klasifikacija, verzije, rokovi, prava pristupa i audit.
9. AML/KYC: kontrolne liste i ograničen pristup; sadržaj i rokove čuvanja potvrditi s pravnikom/AML stručnjakom.
10. Media studio: originali nepromjenjivi, foto derivati, obrada u seriji, video, titlovi, formati društvenih mreža, tlocrti i 360 ture.
11. Marketing: predlošci, provjera činjenica, ljudsko odobrenje, feedovi i status po portalu.
12. Finansije: provizije, PDV, fakture/status naplate, agent split ako se odobri i izvještaji.
13. Uprava: KPI, izvještaji, audit, tim, dozvole, postavke i backup.

## Arhitektura za produkciju
- PostgreSQL kao primarna baza; migracije i relacijski integritet.
- Server aplikacija/API; validacija svih podataka na serveru.
- MFA, sesije, RBAC i prava po predmetu; audit svih osjetljivih radnji.
- Privatno S3-kompatibilno skladište, enkripcija, antivirus i potpisani linkovi.
- OCR/dokumentni servis i automatizacijski engine.
- Background jobs za medije, obavijesti, feedove i ponovne pokušaje.
- Observability, monitoring, backup van lokacije i test povrata.

## Važna ograničenja prototipa
Browser localStorage nije sigurna baza, ne sinhronizira uređaje i može se obrisati. Lokalni pregled/obrada fotografije nije AI retuširanje. Video preview nije video montaža. Prikaz statusa portala nije stvarna veza. Nema stvarnih korisničkih računa ni dozvola.

## Prije puštanja u rad
- Učiniti repozitorij privatnim prije bilo kakvog povjerljivog sadržaja.
- Izabrati konačni CRM sistem i odlučiti da li je Frappe CRM dovoljan ili treba Arhiplus aplikacijski sloj.
- Testirati na izmišljenim podacima kompletan put vlasnik → nalog → nekretnina → oglas → upit → obilazak → ponuda → prodaja → provizija → primopredaja.
- Pribaviti službene feed/API ugovore portala i poslovne API pristupe.
- Pravna provjera privatnosti, AML/KYC, elektronskog potpisa i rokova čuvanja.
- Testirati restore baze i medija prije unosa stvarnih podataka.
