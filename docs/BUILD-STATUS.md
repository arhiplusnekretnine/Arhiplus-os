# ARHIPLUS OS — Stanje implementacije
Pregled 10.12.2026.

## Postoji
- Specifikacije modula, CRM-a, uloga, sigurnosti, workflowa, integracija, backup/restore i go-live.
- JSON Schema ugovori i sintetički fixtures; validiran Prisma PostgreSQL model za 25+ CRM entiteta.
- Lokalni pilot konfiguracije Homepage, Paperless-ngx i Activepieces.
- Skripte za lokalne tajne, start/status/stop i Frappe CRM dev setup.
- HTML dashboard i interaktivni CRM demo.
- Globalno istraživanje portala, CRM platformi, medijskih servisa i standarda.
- Registar konektora, adapter arhitektura i server-side Pedra/Frappe REST klijenti (bez stvarnih kredencijala).

## Nije završeno / nije dokazano
- Docker pilot nije pokrenut na korisnikovom računaru.
- Frappe CRM nije konfigurisan i testiran sa Arhiplus rolama.
- Nema potvrđene produkcijske baze za novi projekat.
- Nema produkcijske autentifikacije/MFA/record-level authorization u HTML demo-u.
- Nema web aplikacije povezane na server bazu.
- Paperless/Activepieces nisu end-to-end povezani.
- Nijedan portal, Meta, WhatsApp, e-mail ili Pedra nije povezan na Arhiplus nalog.
- Nema produkcijskog hostinga, domena, TLS, backup restore dokaza ili obuke.

## Blokade
- Repo je javan; vlasnik ga treba prebaciti na Private prije povjerljivih podataka ili tajni.
- Povezani Neon nalog ima stari projekat Arhiplus. Ne koristi se jer nije odobreno ponovno korištenje starog backend-a. Za novu bazu treba nova izričita odluka o projektu/regionu.
- Hosting, domen, budžet i region podataka zahtijevaju odobrenje.
- Portali, Meta, WhatsApp, e-mail i Pedra traže račune/kredencijale/dozvole/ugovore.
- AML/KYC, retention, ugovori i e-potpis zahtijevaju lokalnu pravnu provjeru.

## Sljedeći redoslijed
1. Privatnost repozitorija i pregled historije.
2. Lokalni pilot sa sintetičkim podacima.
3. Frappe CRM proof-of-fit i odluka o CRM backend-u.
4. Baza/migracije, login/MFA/RBAC, API, audit i testovi.
5. Real-estate dossier i transakcijski workflow.
6. Paperless OCR, private storage, media pipeline.
7. Activepieces automation, communications.
8. Portal connectors i lead ingestion.
9. Media API.
10. Finance, reporting, backup/restore i production rollout.

Ne označiti app kao završenu dok GO-LIVE exit gates nisu dokazano prošli.
