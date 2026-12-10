# Globalna platforma za nekretnine — istraživanje za Arhiplus OS

Pregled kandidata, 10.12.2026. Ovo nije potvrda API pristupa niti ugovora.

## CRM funkcije koje treba usvojiti
- Jedinstveni dosje kontakta sa historijom poziva, poruka, e-mailova, obilazaka i dokumenata.
- Prodajni pipeline, automatski zadaci, podsjetnici i mjerenje vremena do prvog odgovora.
- Buyer matching sa objašnjenjem kriterija koji odgovaraju i onih koji nedostaju.
- Dosje nekretnine sa izvorom svake činjenice, datumom provjere, pravnim statusom i historijom cijena.
- Distribucija oglasa i status sinhronizacije po kanalu.
- Transakcijski checklist, odobrenja, provizije, primopredaja i arhiva.
- Izvještaji vlasnicima, analitika tima, audit trail i prava pristupa.

## Portali za istražiti po tržištima
- BiH: OLX.ba, GoHome.ba, Indomio.ba, Nekretnine.ba, BH Nekretnine.
- Hrvatska: Njuškalo, Crozilla, Index Oglasi, Oglasnik.
- Srbija/Crna Gora: 4zida, Nekretnine.rs, City Expert, Estitor.
- Slovenija: Nepremicnine.net.
- Njemačka/Austrija: ImmobilienScout24, Immowelt, Immonet, willhaben.
- UK/Irska: Rightmove, Zoopla, OnTheMarket, Daft.ie.
- Španija/Portugal/Italija: Idealista, Fotocasa, Habitaclia, Immobiliare.it, Imovirtual.
- Francuska/Benelux/Poljska/Nordics: SeLoger, Leboncoin, Funda, Otodom, Hemnet.
- SAD/Kanada: Zillow, Realtor.com, Redfin, Realtor.ca (MLS/IDX uslovi).
- Bliski istok: Bayut, Property Finder, Dubizzle.
- Azija/Australija: 99.co, PropertyGuru, Realestate.com.au, Domain, iProperty.

## Integracijski standardi
OpenImmo je koristan evropski XML standard koji treba razmotriti kao interni adapter. Propertybase dokumentacija navodi podršku za brojne portale i OpenImmo/IS24 feedove; pojedini kanali traže direktni dogovor ili komercijalni paket. Rightmove je prvenstveno agent feed za slanje oglasa, Daft.ie pristup je po odobrenju, a dostupnost Zoopla API-ja je promjenjiva i mora se potvrditi direktno. Listingrail navodi jedinstveni API za pretragu podataka iz više portala, ali to ne daje automatsko pravo ponovne objave tih podataka.

## Foto, video, 3D i marketing alati
- ReHub Studio: HDR, uklanjanje nereda, virtual staging, video od fotografija, 360 ture i tlocrti.
- FloorStage: AI obrada fotografija, virtual staging, tlocrti i galerije za isporuku klijentu.
- Zestio: foto studio, video, društveni formati, 2D/3D tlocrti, ture, kalendar i API.
- Domova: foto alati, AI staging, video pokreti, montaža i brendirani video.
- Realito: foto korekcija, uklanjanje distrakcija, virtual staging, video timeline i virtual tour.

## Predloženi redoslijed integracija
1. OLX.ba i portali koje Arhiplus već koristi: pribaviti direktni feed/API zahtjev i testni nalog.
2. Web katalog i društvene mreže kroz službene API-je i poslovne naloge.
3. E-mail i WhatsApp kroz dozvoljene API-je, uz evidentiranu saglasnost i historiju komunikacije.
4. Testirati 2–3 foto/video servisa na istom setu fotografija i uporediti kvalitet, cijenu po nekretnini, prava korištenja i privatnost.
5. Uvesti OpenImmo adapter i standardizirani interni format oglasa; svaki portal dobija zasebno mapiranje polja i status.

## Obavezni status konektora
Nije provjeren / Kontaktiran / Ugovor u toku / Testno povezano / Aktivno / Greška / Pauzirano. Za svaki konektor bilježiti vlasnika, službenu dokumentaciju, autentifikaciju, dozvole, naknadu, limit, format, mapiranje, retry, log, odobrenje i datum zadnje provjere.

## Sigurnosna pravila
Ne koristiti scraping niti neslužbenu automatizaciju. Ne označavati kanal kao povezan bez stvarnog testa. Ne objavljivati oglas bez ljudskog odobrenja. AI staging i virtualne izmjene moraju biti jasno označene kao ilustrativne i ne smiju prikazivati lažne karakteristike nekretnine.

## Izvori
- Propertybase portal integrations: https://help.propertybase.com/hc/en-us/articles/203757446-Portal-Integration-Overview
- Listingrail Europe overview: https://listingrail.com/europe/
- Listingrail unified API: https://listingrail.com/
- ReHub Studio: https://www.rehub.studio/
- FloorStage: https://floorstage.com/
- Zestio: https://www.zestio.de/en
- Domova: https://domova.ai/
- Realito: https://realito.ai/
