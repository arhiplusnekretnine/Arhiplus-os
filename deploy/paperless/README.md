# Paperless-ngx — Arhiplus document archive pilot

Official project documentation: https://docs.paperless-ngx.com/
Official configuration reference: https://docs.paperless-ngx.com/configuration/

## Purpose
Archive originals, run OCR, classify documents, and make the text searchable. Paperless is the file archive, not the CRM and not the legal authority for document validity.

## Start
From this directory in WSL:
```bash
cp .env.example .env
# Edit .env and replace all placeholder secrets with unique random values.
mkdir -p consume export
docker compose config
docker compose up -d
docker compose ps
```
Open http://localhost:8001.

Create the first administrator using the official Paperless management command documented by the current release. Do not rely on default credentials. Confirm current first-run behavior before sharing the instance.

## Initial test
Use synthetic documents only:
- fictional brokerage agreement;
- fictional property sheet;
- fictional AML/KYC checklist with invented names and numbers;
- fictional project-bureau contract.

Check OCR text, tags, correspondents, document types, dates, export and restore. Preserve the original file. OCR and automatic matching may be wrong; a staff member must confirm document type, client/property link, and metadata.

## OCR language
The pilot starts with English OCR only because language packs and recognition accuracy vary by image. Test Bosnian/Croatian/Serbian Latin samples and install/configure the appropriate Tesseract language packs only after confirming the container supports them. Do not assume OCR output is accurate enough for legal names, ID numbers, cadastral references, dates, or money.

## Security
- Compose binds the web interface to 127.0.0.1:8001.
- Internal database and broker are on a private Docker network and have no published ports.
- Never expose this pilot to the public internet.
- Do not put real contracts, IDs, bank statements, or client data in this pilot until production security, role permissions, retention, and backup/restore are approved.
- Keep .env private. Back up the encryption secret securely with the data; without it, recovery may be impaired.

## OCR language configuration
The pilot requests English plus Bosnian, Croatian, and Serbian Latin OCR:
- `PAPERLESS_OCR_LANGUAGE=eng+bos+hrv+srp_latn`
- `PAPERLESS_OCR_LANGUAGES=bos hrv srp-latn`

The Compose file builds a small local image from the official Paperless image and installs the Debian Tesseract language packages at image-build time. This keeps the runtime Paperless network isolated and avoids package installation during service startup. The first image build requires internet access from Docker. Test representative typed and scanned documents in Bosnian/Croatian/Serbian Latin before deciding whether this combination is optimal. OCR output is a search aid, not a verified transcription; staff must compare critical names, parcel identifiers, amounts, and legal text against the original.
