# ARHIPLUS OS — CRM core

# Vizuelni prototip Arhiplus OS

Ovaj folder sadrži statički, responzivni HTML prototip interfejsa.

## Kako pregledati direktno s telefona
1. Otvori [index.html](index.html) na GitHubu.
2. Za vizuelni pregled na samom GitHubu koristi SVG sliku u glavnom README-u: [dashboard preview](../docs/preview-dashboard.svg).
3. HTML fajl je izvorni prototip i može se otvoriti lokalno u browseru kada se projekat preuzme na računar.

GitHub prikaz izvornog HTML-a ne izvršava aplikaciju. Za javni klikabilni preview potrebno je uključiti GitHub Pages ili drugi hosting. To još nije uključeno; ne želim uključivati javno objavljivanje aplikacije bez tvoje potvrde, jer je repozitorij trenutno javan.

## Šta je uključeno
- Lijevi navigacijski meni za module agencije.
- Pregled poslovanja s demo KPI karticama.
- Aktivnosti, zadaci i brzi pristup.
- Navigacija između modula.
- Responzivni prikaz za telefon i desktop.

Svi podaci su izmišljeni. Prototip nije povezan s bazom, CRM-om, dokumentima niti stvarnim klijentima.


## Novi CRM demo

[Otvori interaktivni CRM demo](crm-demo.html). Demo omogućava lokalno dodavanje, izmjenu, pretragu i brisanje osnovnih zapisa u modulima: nekretnine, kontakti, upiti, zahtjevi kupaca, nalozi, obilasci, ponude, dokumenti, zadaci i marketing. Podaci ostaju u localStorage tog browsera. To nije produkcijska baza niti sigurna aplikacija. Ne unositi stvarne podatke.

Foto/video modul u glavnom prototipu je samo prikaz radnog toka; napredna AI obrada, 3D/360 i montaža videa nisu implementirani.


## Build status

This branch includes automated Prisma schema validation and Next.js production build checks on pushes. Production activation is blocked until a dedicated database URL and authentication secrets are configured; the existing Arhiplus Neon project is intentionally left untouched.

Vercel project is configured to build this Next.js application from the `prototype/` root.
