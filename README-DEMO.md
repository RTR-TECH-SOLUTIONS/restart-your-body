# Restart Your Body · demo

Demo pentru cabinetul lui Răzvan Iosif (masaj sportiv, dry needling, tehnici osteopatice), Str. Nerva Traian 19A, Sector 3, București.
Publicat la https://demo.mrwebsites.ro/restart-your-body/ (fără indexare).

## Cum rulezi

```bash
npm install
npm run dev        # http://127.0.0.1:4417
npm run build      # build pentru domeniul clientului (rădăcină)
```

Copia de pe demo.mrwebsites.ro se construiește în GitHub Actions (`.github/workflows/deploy.yml`) cu
`SITE_URL=https://demo.mrwebsites.ro` și `SITE_BASE=/restart-your-body`, plus un `robots.txt` care blochează indexarea.
Toate linkurile interne trec prin `u()` din `src/lib/cale.ts`.

## De unde vine structura

Aleasă de Mario pe 18 dec 2026: **kinetic.ro** (bară de contact, header alb cu buton plin, „Mă doare [zona]”, zonele
corpului desenate din linii, „de ce noi” pe rânduri poză + text, terapii cu bandă de poze, poză mare pe toată lățimea,
pachete, recenzii, programare, footer închis). Întrebările frecvente și harta, luate ca idee de la kinomed.ro.
Research complet în `_research/NOTE.md` (nu e în repo).

Culori din materialul clientului: mov `#591D8A` din logo și firmă (singurul accent), griul cald al pereților
din cabinet pe secțiuni, prunul fotoliilor de la recepție în footer. Fonturi: Montserrat pe titluri, Open Sans pe text.

## Ce e real și ce e pus de noi

Real (din Google Business și Instagram): adresa, telefonul, programul, nota 5,0 din 77 de recenzii, recenziile
(copiate cum au fost scrise, fără emoji), terapiile, pozele cabinetului și poza cu Răzvan la lucru, logoul (vectorizat).

Pus de noi, marcat cu `TODO(real)` în cod:

- **Prețurile și abonamentele** (`src/data/site.ts`), după piața din București. Se iau de la Răzvan.
- **Pozele de la terapii** (Unsplash, licență liberă): dry needling, masaj, manevre, kinesio tape, ventuze, domiciliu,
  plus două din „De ce să vii”. Se înlocuiesc cu poze făcute de Răzvan în cabinet (merg și cadre din reel-urile lui).
- **Anul deschiderii** (2022, după primele recenzii de pe Google) din banda de cifre.
- **Răspunsurile de la întrebări frecvente** (durate, ce aduci, domiciliu).
- **Lista cursurilor / certificărilor** din „Despre Răzvan”: acum e o frază generală, fără diplome inventate.
- **Logoul**: vectorizat din imaginea primită; dacă are fișierul original, îl punem pe acela.
- **Poza din hero**: e verticală și nu e HD; o poză orizontală, la rezoluție mare, ar permite hero pe toată lățimea, ca la Kinetic.

Funcționalități care merg în demo:

- selectorul „Mă doare [zona]” din hero deschide zona în „Ce te doare?”;
- zonele (tab-uri, cu tastatura), fiecare cu recenzia reală potrivită;
- terapiile (bandă cu săgeți, descrierea terapiei alese pe desktop);
- galeria cabinetului cu poze mari (tastatură, swipe);
- formularul de programare cu validare, care deschide WhatsApp cu mesajul completat;
- harta Google (pinul cade pe profilul cabinetului);
- meniul de pe mobil și butonul flotant de WhatsApp.

## La proiectul real

1. Datele de la Răzvan: tarife, poze noi (portret + terapii), cursuri, anul deschiderii, domeniul `restartyourbody.ro`
   (înregistrat din 2022, fără DNS acum).
2. Research SEO RO + keyworduri (masaj sportiv / dry needling / kinetoterapie + Sector 3 / București), confirmate cu Mario.
3. Pagini separate pe terapii și afecțiuni (cum are Kinetic), `LocalBusiness` / `HealthAndBeautyBusiness` schema, sitemap,
   linkul site-ului pus în Google Business (acum trimite pe Instagram).
4. Pachetul legal (cookies + Termeni + Confidențialitate, harta doar cu acord) și „Realizat de MR Websites” în footer.
5. Programări: WhatsApp rămâne; opțional o copie pe e-mail (Resend) sau un calendar cu ore libere.
6. Deploy static pe Hostinger.
