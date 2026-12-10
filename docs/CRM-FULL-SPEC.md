# ARHIPLUS OS — Potpuna specifikacija CRM-a

## Kontakti i organizacije
Fizička i pravna lica; višestruke uloge (vlasnik, kupac, prodavac, zakupodavac, zakupac, partner); telefoni/e-mailovi; preferirani kanal; jezik; saglasnosti i opt-out; izvor i preporuka; deduplikacija; relationship graph; suvlasnici, punomoćnici i povezane firme. Merge samo uz odobrenje i reverzibilni audit.

## Lead intake i pipeline
Kanali: OLX, web, WhatsApp, telefon, e-mail, Meta lead ads, preporuke, portal e-mailovi, ručni unos. Auto capture, source attribution, spam flag, round-robin/geografska dodjela, SLA timer, speed-to-lead, missed lead queue, escalation, action plans, follow-up, reason lost. Pipeline: Novo → Prvi kontakt → Kontaktiran → Kvalifikovan → Zahtjev definisan → Matching → Obilazak → Ponuda → Pregovori → Dobijen/Izgubljen → Arhiva.

## Dosje nekretnine
Interni ID, šifra, tip, namjena, lokacija, katastarska općina/parcela uz ograničen pristup, koordinate, pristup, površine s metodom mjerenja, sobe, sprat, lift, grijanje, energent, instalacije, parking, stanje, godina, infrastruktura. Pravni status mora imati izvor i datum: izjava vlasnika, dokument, nezavisna provjera, sporno, isteklo. Historija cijena, provizija, mandat, originalni mediji i derivati, prava i status objave.

## Vlasnički nalozi i ugovori
Vlasnici/suvlasnici, punomoći, nalog, ekskluzivitet, provizija, PDV, trajanje, otkazni uslovi, potpis, status, predlošci, numeracija, verzije, approval. Trenutna politika Arhiplusa: redovni i ekskluzivni nalog 3% + PDV do formalne odluke uprave. Podsjetnici 30/14/7/1 dan; blokada objave po isteku naloga.

## Kupci i matching
Lokacija, budžet, tip, površina, sobe, sprat, parking, lift, grijanje, stanje, must-have, excluded, vremenski okvir i preferirani kanal. Saved searches. Matching mora pokazati kriterije koji odgovaraju, koji ne odgovaraju i koji su nepoznati. Agent odobrava preporuku.

## Obilasci i kalendar
Zahtjev, termini, potvrda agenta, klijent, učesnici, pristup/ključ, podsjetnik, check-in, ishod, feedback, objections i sljedeći korak. Calendar sync samo uz OAuth. Konflikt termina, buffer, no-show i otkazivanje.

## Ponude i prodaja
Append-only ponude/protuponude: iznos, valuta, datum, rok, uslovi, autor, dokument, status i odobrenje. Transaction checklist: predugovor, notar, dokaz uplate, porezne/katastarske radnje, provizija, račun, ključevi, očitanja, zapisnik, potpisi, finalni dokumenti, arhiva.

## Dokumenti i AML/KYC
Paperless arhiva, OCR B/H/S Latin, klasifikacija, full-text search, verzije, hash, watermark, prava pristupa, retention i legal hold. AML/KYC checklist, reviewer, evidence reference i audit; posebno ograničene role. AI ekstrakcija je samo prijedlog i mora biti ljudski potvrđena. Ne čuvati skenirane ID dokumente u običnim CRM poljima.

## Komunikacije
Jedinstveni timeline poziva, e-maila, WhatsAppa, SMS-a, sastanaka i bilješki; template; voice note transcription; sažetak; follow-up; consent; opt-out; delivery status; provider ID; attachments. Chatbot samo nad odobrenim činjenicama i s eskalacijom čovjeku.

## Media Studio
Upload s telefona, batch obrada, originali read-only, derivati s lineage. Auto rotate, resize, compress, watermark, crop presets, exposure/color, perspective correction. AI staging/declutter/sky/retouch sa disclosure i approval. Video storyboard 9:16/1:1/16:9, titlovi, voiceover, logo, licencirana muzika, export i thumbnails. 2D tlocrt, 3D/360, QR share. Ne lažirati prostor, dimenzije, pogled ili stanje.

## Marketing i portali
Jedan odobreni oglas → jezičke verzije → channel mapping. Web katalog, SEO lokacijske stranice, structured data, sitemap i lead capture. External ID, status, last sync, error, retry, unpublish. Kampanje, kalendar, asset library, analytics, UTM, budget. Ljudsko odobrenje za objavu, cijenu i plaćene oglase.

## Zadaci i automatizacija
Task, reminder, SLA, recurring, dependencies, checklist, escalation. Trigger-condition-action, dry-run, audit, retry, pause/kill switch. Nema automatskog prihvatanja ponude, potpisa, promjene cijene ili finansijske obaveze.

## Finansije
Provizija po efektivnoj politici, osnovica, PDV, bruto/neto, dospjelo, naplaćeno, troškovi marketinga, agent attribution i odobrena raspodjela. Fakture i knjigovodstvo ostaju povezani s lokalnim računovodstvenim programom; CRM prati status i reference.

## Uprava i sigurnost
Dashboard: leadovi, response time, pipeline, aktivni nalozi, isteci, oglasi, obilasci, ponude, prodaje, provizije, dugovanja. Agent scorecard, RBAC, record-level access, MFA, audit, session revocation, backup/restore, retention i data export. Client portal u kasnijoj fazi.

## Prihvatni testovi
1. Vlasnik → KYC checklist → nalog → dokumenti → nekretnina → odobrenje oglasa → portali.
2. Kupac → upit → dodjela → kvalifikacija → zahtjev → matching → obilazak → ponuda → prodaja → provizija → primopredaja.
3. Portal lead → dedupe → assignment → SLA → timeline → follow-up → conversion report.
4. Original fotografije → derivati → video → approval → portal export.
5. Agent ne može otvoriti tuđe predmete; uprava vidi sve; AML dokumenti samo ovlaštenim rolama.
6. Isključen konektor ne šalje ništa; retry ne stvara duplikat.
