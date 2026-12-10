# Arhiplus OS — CRM Implementation Plan

Frappe CRM je prvi lokalni proof-of-fit kandidat, ne konačna produkcijska odluka. Arhiplus OS zadržava nekretninski model i procese. Aktivni scope je isključivo agencija za nekretnine; projektni biro nije dio sistema.

## A. Lokalni pilot
Pokrenuti scripts/setup-crm-dev.sh. Skripta preuzima službeni Frappe CRM development Compose i init fajlove, validira konfiguraciju i pokreće izolirani pilot. Razvojna ruta: http://crm.localhost:8000/crm. Odmah promijeniti razvojnu lozinku; ne izlagati javno. Dokumentacija: https://docs.frappe.io/crm/introduction/installation.

## B. Role i prava
Sintetički korisnici: Uprava, Agent, Marketing, Finansije, Tehnički administrator. Testirati default-deny, record-level pristup i direktne URL/API pokušaje. Tehnički admin nema automatsko pravo poslovnog odobravanja.

## C. Pipeline
Novo → Prvi kontakt → Kontaktiran → Kvalifikovan → Zahtjev evidentiran → Matching → Obilazak → Ponuda → Pregovori → Dobijen → Izgubljen → Arhiva. Svaka promjena bilježi aktera, vrijeme, razlog i sljedeću radnju.

## D. Nekretninski model
Koristiti docs/CRM-FULL-SPEC.md, docs/CRM-FIELD-MAPPING.md i schemas/*.json. Custom fields uvoditi nakon provjere dozvola i API podrške.

## E. Integracije
Samo službeni API/webhook/feed. Prvo read-only, zatim sintetički create, update i deactivate. Implementirati idempotency, audit, bounded retry, approval i kill switch. Vidi docs/INTEGRATION-ADAPTERS.md.

## F. Prihvat
Testirati owner-to-sale, buyer-to-viewing, lead intake, role isolation, OCR, media lineage, connector retry i backup restore. Samo izmišljeni podaci.
