# MarkOn CMS (Payload 3)

Indholdet på MarkOn-websitet redigeres her. Websitet er stadig Astro (roden af repoet). Det henter
siderne, menuen, footeren og billederne fra Payload, når det bygges.

```
Redaktør → Payload (cms/, Next.js) → "Offentliggør ændringer" → Netlify build hook → Astro bygger sitet
                 │                                                         │
          Supabase Postgres + Supabase Storage (S3)             henter fra PAYLOAD_URL ved build
```

- **Sider**: én side pr. URL. Den består af sektioner (25 bloktyper, de samme som i `src/content.config.ts`). En side kan ligge under en anden (*Overside*); så følger URL og brødkrummer med.
- **Medier**: billeder. Alt-tekst er påkrævet. Fokuspunkt, tjek af format og nedskalering ved upload, forslag til alt-tekst med AI (se *Opsætning af nye funktioner*).
- **Filer**: kataloger (PDF) og videoer. Websitet kopierer dem til `/filer/` ved build.
- **Site**: logo, menu og mega menu, kontakt, footer og medarbejdergrupper (svarer til `src/content/site/site.json`).
- **Indhold**: samlinger, der skrives ét sted og vælges i sektionerne: Genbrugelige sektioner, Sideskabeloner, Cases, Medarbejdere, FAQ, Tags og Faste tekster. Astro-loaderen folder valgene ud, så websitet får samme form som før (se *Opsætning af nye funktioner*).
- **Brugere**: rollerne *Admin* (alt, også brugere og sletning af sider) og *Redaktør* (redigere og udgive indhold).
- **Kladder og versioner**: "Gem kladde" ændrer ikke websitet. "Offentliggør ændringer" udgiver og kalder Netlifys build hook. Tidligere udgaver ligger under fanen Versioner.

## Opsætning, trin for trin

Der er to sites på Netlify:

| Netlify-site | Base directory | Hvad |
|---|---|---|
| **markon-dk** (findes) | *(roden)* | Astro-websitet |
| **markon-cms** (nyt) | `cms` | Payload admin og API |

1. **Supabase**: opret et projekt (region EU, fx Frankfurt). Under *Storage* opretter du en bucket, der hedder `medier`. Slå *Public bucket* fra, så Payload står for adgangen.
2. **Netlify, nyt site til CMS'et**: *Add new site → Import an existing project →* vælg repoet `caspertheilgaard-del/mark-on`. Sæt *Base directory* til `cms`. Build-kommando og publish-mappe kommer fra `cms/netlify.toml`.
3. Sæt miljøvariablerne for **markon-cms** (tabellen herunder) og deploy. Første build kører databasemigrationen og opretter tabellerne i Supabase.
4. Åbn `https://<markon-cms>.netlify.app/admin` og opret den første bruger. Den bliver automatisk *Admin*.
5. **Indholdet flyttes ind automatisk.** Buildet kører `npm run import:foerste-gang`, som importerer alle sider, Site og billeder, når der ingen sider er i Payload. I loggen står optællingen (Sider, Sektioner, Billeder med *OK*). Bagefter springes importen over, så redigeret indhold aldrig overskrives. Vil du importere forfra fra din egen computer, kan du stadig bruge `npm run import` med en `cms/.env` (se *Lokal udvikling*); det sletter sider og medier i Payload først.
6. Sæt `PAYLOAD_URL` og opret build hooket for **markon-dk** (tabellen herunder), og sæt `NETLIFY_BUILD_HOOK_URL` på **markon-cms**.
7. Tryk *Trigger deploy* på **markon-dk**. Byggeloggen skal vise `Hentede 27 sider fra Payload`.

Indtil `PAYLOAD_URL` er sat, bygger **markon-dk** fra JSON-filerne i repoet som hidtil.

## Miljøvariabler

Sættes i Netlify under *Site configuration → Environment variables → Add a variable*. Vælg *Contains secret values*, hvor der står **hemmelig**.

### markon-cms (Payload)

| Variabel | Værdi | Hvor du finder den |
|---|---|---|
| `DATABASE_URI` | `postgresql://postgres.<ref>:<password>@aws-0-<region>.pooler.supabase.com:5432/postgres` **(hemmelig)** | Supabase → projektet → *Connect* (knappen øverst) → *Connection string* → **Session pooler**. Erstat `[YOUR-PASSWORD]` med databasens adgangskode. Har du glemt den: *Project Settings → Database → Reset database password*. Brug Session pooler (ikke *Direct connection*), fordi Netlify ikke kan bruge IPv6. |
| `PAYLOAD_SECRET` | En lang tilfældig streng, mindst 32 tegn **(hemmelig)** | Lav den selv, fx med `openssl rand -hex 32` i en terminal. Skift den ikke senere: så bliver alle logget ud. |
| `PAYLOAD_PUBLIC_SERVER_URL` | `https://<markon-cms>.netlify.app` (uden `/` til sidst) | CMS-sitets adresse i Netlify (*Site overview*), eller dit eget domæne, hvis du sætter et på. |
| `S3_BUCKET` | `medier` | Navnet på bucketen fra trin 1 (Supabase → *Storage*). |
| `S3_ENDPOINT` | `https://<ref>.supabase.co/storage/v1/s3` | Supabase → *Project Settings → Storage → S3 Connection → Endpoint*. |
| `S3_REGION` | fx `eu-central-1` | Samme sted: *S3 Connection → Region*. |
| `S3_ACCESS_KEY_ID` | Access key ID **(hemmelig)** | Supabase → *Project Settings → Storage → S3 Access Keys → New access key*. Nøglen vises kun én gang. |
| `S3_SECRET_ACCESS_KEY` | Secret access key **(hemmelig)** | Samme sted som `S3_ACCESS_KEY_ID`. |
| `NETLIFY_BUILD_HOOK_URL` | `https://api.netlify.com/build_hooks/<id>` **(hemmelig)** | Netlify → **markon-dk** (websitet, ikke CMS'et) → *Site configuration → Build & deploy → Continuous deployment → Build hooks → Add build hook*. Kald den fx "Payload". Branch: `main`. |

| `SMTP_HOST` | fx `smtp.resend.com` | Mailserveren, der sender *glemt adgangskode* og invitationer. Uden den sendes ingen mails (de står kun i Netlifys funktionslog). |
| `SMTP_PORT` | `465` (eller `587`) | Hos mailudbyderen. |
| `SMTP_USER` | fx `resend` | Hos mailudbyderen. |
| `SMTP_PASS` | Adgangskode eller API-nøgle **(hemmelig)** | Hos mailudbyderen, fx Resend → *API Keys → Create API key*. |
| `EMAIL_FROM` | fx `cms@markon.as` | Afsenderen. Domænet skal være godkendt hos mailudbyderen (hos Resend: *Domains → Add domain* og DNS-posterne hos den, der har markon.as). |
| `ANTHROPIC_API_KEY` | API-nøgle til Claude, starter med `sk-ant-` **(hemmelig)** | console.anthropic.com → *API Keys* → *Create Key*. Slår knappen *Foreslå alt-tekst* til. Uden den vises en kort forklaring i Medier, og knappen er væk i sektionerne. Sæt den med scope *Builds* og *Functions*. |
| `ANTHROPIC_MODEL` | Valgfri, fx `claude-haiku-5-5` | Modellen til alt-tekster. Tom = `claude-haiku-5-5`. |
| `S3_KLIENT_UPLOAD` | Valgfri: `1` | Store filer i *Filer* (PDF og video over ca. 6 MB) uploades direkte fra browseren til Supabase i stedet for gennem Netlify, som afviser kald over ca. 6 MB. Kræver, at bucketen tillader upload fra CMS'ets adresse (CORS). Ikke afprøvet mod Supabase endnu: prøv med en stor PDF, før I regner med det. |

`NODE_VERSION` (22) står allerede i `cms/netlify.toml`. Payload kræver Node 22.23.5 eller nyere, og Netlify bruger den nyeste 22.x.

### markon-dk (Astro-websitet)

| Variabel | Værdi | Hvor du finder den |
|---|---|---|
| `PAYLOAD_URL` | `https://<markon-cms>.netlify.app` (uden `/` til sidst) | Samme adresse som `PAYLOAD_PUBLIC_SERVER_URL` ovenfor. Uden den bygger sitet fra JSON-filerne i repoet. |

Websitet læser kun udgivet indhold, og det er offentligt, så der skal ingen nøgle til.

## Opsætning af nye funktioner

| Funktion | Variabel / manuelt trin | Hvor |
|---|---|---|
| SEO pr. side (delingsbillede, kort fortalt, canonical, noindex) og Google-forhåndsvisning | Ingen. Felterne står under *SEO* på hver side. | Payload → Sider |
| Kampagnesider | Ingen. Sæt flueben i *Kampagneside* i højre side: siden får noindex og kommer ikke i sitemap og llms.txt. Menuen styres som før. | Payload → Sider |
| Site-SEO | Sæt *Websitets adresse* til det rigtige domæne (fx `https://markon.dk`), når det er flyttet. Tom = `https://markon-dk.netlify.app`. | Payload → Site → fanen *SEO* |
| Overskriftsniveau og skjul på mobil/tablet | Ingen. Boksen *Visning* nederst i hver sektion (og *Skjul på* under toppens billede). Siden skal have præcis én H1 for at kunne udgives. | Payload → Sider → sektion |
| Cases | Ingen. Skriv casen i *Indhold → Cases*, og vælg den i *Cases fra samlingen* i Case-mosaik, Case-gitter (flere) eller Case-bånd (én). Valgte cases bruges i stedet for dem, der er skrevet i sektionen. Mosaikkens størrelser følger rækkefølgen: stor, lille, lille, bred. | Payload → Indhold → Cases |
| Medarbejdere | Ingen. CMS-buildet kopierer én gang personerne fra *Site → Medarbejdere* til samlingen (`npm run flyt-til-samlinger`). En gruppe i Site viser de medarbejdere, hvis *Gruppe* hedder det samme, sorteret efter *Rækkefølge*; har gruppen ingen, bruges Sites gamle liste. Sektionen Team kan også vælge personer. | Payload → Indhold → Medarbejdere |
| FAQ-bibliotek | Ingen. Skriv spørgsmålet i *Indhold → FAQ*, og vælg det i FAQ-sektionens *Spørgsmål fra biblioteket*. De vises efter sektionens egne spørgsmål, i den valgte rækkefølge, og kommer med i sidens FAQPage-data. | Payload → Indhold → FAQ |
| Faste tekster | Ingen. Skriv `{navn}` i en tekst på en side, en genbrugelig sektion eller i Site, fx `{telefon}`. Værdien sættes ind ved build. Et ukendt navn kan ikke udgives (dansk fejl i admin), og stopper buildet med sidens adresse, så det aldrig vises på websitet. Uden `PAYLOAD_URL`: `src/content/faste-tekster.json`. `[ANTAL]` og andre pladsholdere i firkantede parenteser påvirkes ikke. | Payload → Indhold → Faste tekster |
| Tags og produktlister | Ingen. Opret tags i *Indhold → Tags*, sæt dem på produktsiderne (*Tags* i højre side), og vælg tagget i en Karrusel eller Produkter-sektion (*Vis produktsider med tagget*). Listen får de udgivne sider med tagget efter sektionens egne kort, sorteret A-Å efter titel, højst *Højst antal* (tom = 6). Titel og billede fra Produkt-toppen (ellers Toppen), tekst fra SEO-beskrivelsen, link til siden. | Payload → Indhold → Tags og Sider |
| Genbrugelige sektioner | Ingen. Skriv sektionen i *Indhold → Genbrugelige sektioner*, offentliggør den, og vælg den på siderne med sektionstypen *Genbrugelig sektion*. Når den offentliggøres, bygges websitet igen. En side kan kun udgives, hvis sektionen er offentliggjort, og H1-tjekket tæller den med. | Payload → Indhold → Genbrugelige sektioner |
| Sideskabeloner | Ingen. På en ny side uden sektioner: vælg *Start fra skabelon* og tryk *Gem kladde*; siden får en kopi af skabelonens sektioner. Importen laver *Firmagaveside* og *Produktside* med pladsholdere. | Payload → Indhold → Sideskabeloner |
| Sidetræ (Overside) | Ingen. Vælg *Overside* i højre side: URL'en bliver oversidens URL + sidens sidste led (skriv kun fx `kundegaver`). *Lav brødkrummer automatisk* (til som standard på nye sider) laver Forside › oversiderne › siden ud fra titlerne. Importen har sat oversider på de 18 undersider uden at ændre URL eller brødkrummer; kun de sider, hvor de automatiske brødkrummer er præcis som før, har automatik slået til. En side kan ikke ligge under sig selv eller sine egne undersider. | Payload → Sider (højre side) |
| Links følger med | Ingen. Når en udgivet side offentliggøres med en ny URL (eller dens overside flytter), retter CMS'et alle links til de gamle adresser (href-felter, canonical og `[tekst](/side/)` i tekster) i sider, genbrugelige sektioner, sideskabeloner, cases, FAQ og Site, også i kladder, uden at udgive kladderne. Undersiderne flytter med, og der laves 301-viderestillinger fra alle gamle adresser (gamle viderestillinger peger direkte på den nye adresse, så der ikke bliver kæder). Hvad der skete, står i *Seneste flytning* i højre side og i loggen. Store flytninger (mange undersider) kan tage op til ca. 20 sekunder. | Payload → Sider |
| Linkvælger | Ingen. Alle linkfelter har *Vælg side* under feltet: søg på titel eller adresse, og klik, så indsættes sidens URL. Man kan stadig skrive `https://…`, `tel:`, `mailto:` eller `#`. Under feltet står, hvilken side linket peger på, eller at ingen side har adressen. | Payload → Sider, Site, Cases |
| Tjek af menu og footer | Ingen. Site kan kun offentliggøres, når alle interne links (der starter med `/`) peger på udgivne sider. Fejlen står ved feltet. Som kladde må de gerne pege på sider, der ikke er klar. | Payload → Site |
| Sektionen *Tekst* (juridiske sider) | Ingen. Overskrift og afsnit, der hver er brødtekst, mellemoverskrift eller punktliste, i én kolonne (max 720 px). Sideskabelonen *Juridisk side* har pladsholdere; teksten skal komme fra MarkOn. | Payload → Sider → Tilføj sektion |
| Formatering i tekster | Ingen. Overskrifter og brødtekst (Top, Kort, Billedkort, Bånd, Karrusel, Produktgrupper, FAQ-svar og Tekst) har knapperne *Fed*, *Kursiv* og *Link*: markér teksten, og tryk. Det bliver til `**fed**`, `*kursiv*` og `[tekst](/side/)`, som websitet viser som fed, kursiv og link (eksterne links åbner i samme fane, med `rel="noopener"`). Andre felter viser ikke formateringen, så de har ingen knapper. | Payload → Sider |
| Redigerbar 404-side | Ingen. Opret en side med URL'en `/404/`. Den bliver til `404.html`, som Netlify viser ved forkerte adresser, med noindex og uden sitemap og llms.txt. Uden den viser websitet en enkel standardside (*Siden findes ikke* med links til forsiden og Kontakt). | Payload → Sider |
| Kopiér side og sektion | Ingen (Payload har det). **Side:** ⋮ øverst til højre → *Duplikér*. Kopien bliver en kladde, URL og id får `-kopi` (`-kopi-2` osv.), og titlen får *(kopi)*. **Sektion:** ⋯ på sektionen → *Duplikér* (på samme side) eller *Kopiér række* og så ⋯ → *Indsæt række* på en anden side. *Kopiér felt*/*Indsæt felt* på *Sektioner* kopierer alle sektioner. | Payload → Sider |
| Versioner | Ingen (Payload har det). Fanen *Versioner* øverst på en side (og på Site): vælg en version for at se forskellen til den nuværende (*Sammenlign version med*), og tryk *Gendan denne version*. Op til 50 versioner gemmes pr. side. | Payload → Sider → Versioner |
| Forhåndsbilleder af sektioner | Ingen. *Tilføj sektion* viser et lille billede af hver sektionstype (`cms/public/blokke/`). Ændres designet, laves de igen med `npm run blokbilleder` i `cms/` (kræver Playwright med Chromium: `npx playwright install chromium`). | Lokalt, `cms/` |
| Fokuspunkt på billeder | Ingen. Åbn billedet i *Medier*, tryk *Rediger billede*, og sæt fokuspunktet på det vigtige. Websitet bruger det som udsnit alle steder, billedet beskæres (sektioner, cases, medarbejdere, mega menu, produktlister), når *Billedudsnit* i billedfeltet er tomt. Et udfyldt *Billedudsnit* vinder. Midten (50/50) er standard og ændrer intet. *Beskær* i samme vindue gemmer en beskåret kopi. Gælder ikke *Skiftende billeder* (muleposerne), som er en ren liste af billeder. | Payload → Medier |
| Tjek af billedformat | Ingen. Billeder under 200 px brede afvises ved upload (portrætterne på websitet er 232-360 px, så grænsen er sat derefter; SVG tjekkes ikke). Under billedfeltet står en advarsel (ikke en fejl), når formatet ikke passer til stedet, fx 4:5 i billedkort og karrusel og 1200 × 630 px til delingsbilleder. Kortet over forventede formater står i `cms/src/fields/billedformater.ts`. | Payload → Sider, Site, Cases, Medarbejdere |
| Automatisk nedskalering | Ingen. Billeder over 2560 px på den længste led bliver gjort mindre ved upload (aldrig større) og gemt i samme format (JPG, PNG, WebP, AVIF) med fornuftig komprimering. Mindre billeder gemmes præcis som de er, så websitet genkender importens billeder. Websitet laver selv de størrelser, det skal bruge. | Payload → Medier |
| Forslag til alt-tekst (AI) | `ANTHROPIC_API_KEY` (og evt. `ANTHROPIC_MODEL`), se tabellen ovenfor. *Foreslå alt-tekst* under alt-feltet i Medier og i sektionernes billedfelter sender billedet (formindsket) til Claude og sætter et forslag ind. Læs det, ret det, og gem selv. Der gemmes intet automatisk. | Netlify → **markon-cms** → *Site configuration → Environment variables*; nøglen fra console.anthropic.com → *API Keys* |
| Kataloger (PDF) og video | Ingen variabel. Upload under *Filer* (PDF, mp4, webm). Billeder og filer er adskilt, så de aldrig blandes, når man vælger. Linkfelter har *Vælg fil*, der indsætter `/filer/<filnavn>`. Ved build kopierer websitet alle filer til `/filer/` på sin egen adresse. Filen kommer derfor først på websitet ved næste build (uploades den, bygges websitet). Netlify tager imod højst ca. 6 MB pr. upload; større filer kræver `S3_KLIENT_UPLOAD`. | Payload → Filer |
| Video i toppen | Ingen. I *Billede i toppen* vælges *Video (uden lyd)*: en video fra *Filer* og et stillbillede (4:5). Videoen kører automatisk uden lyd og i ring oven på stillbilledet. Besøgende, der har slået animationer fra, ser kun stillbilledet. Hold videoen kort og lille. | Payload → Sider → Toppen |
| Viderestillinger (301/302) | Ingen variabel. Websitet skriver de aktive i `dist/_redirects` ved build. Uden `PAYLOAD_URL` læses `src/content/viderestillinger.json`. Gamle adresser fra Sigurds migreringsplan kan lægges ind her. | Payload → Indstillinger → Viderestillinger |

## Kan ikke logge ind

- **Siden hopper tilbage til login uden fejl:** `PAYLOAD_PUBLIC_SERVER_URL` skal være præcis CMS'ets adresse, `https://markon-cms.netlify.app`, ikke markon-dk og uden `/` til sidst. (Koden fjerner nu selv en `/` til sidst og godkender altid markon-cms.netlify.app.)
- **Glemt adgangskode, og der kommer ingen mail:** mails kræver `SMTP_*` ovenfor. Indtil da kan du nulstille i buildet:
  1. Netlify → **markon-cms** → *Environment variables*: sæt `ADMIN_NULSTIL_EMAIL` (din mail) og `ADMIN_NULSTIL_ADGANGSKODE` (ny adgangskode, mindst 12 tegn, **hemmelig**).
  2. *Deploys → Trigger deploy → Deploy site*. Loggen skriver `Nødadgang: ny adgangskode sat for …` (eller *oprettet som Admin*, hvis brugeren ikke fandtes).
  3. Log ind, og **slet de to variabler** igen. Skift gerne adgangskoden under din bruger.
- **"Kontoen er låst":** efter for mange forkerte forsøg. Nulstillingen ovenfor låser også op.

## Lokal udvikling

```bash
cd cms
cp .env.example .env    # DATABASE_URI til en lokal Postgres; uden S3_BUCKET gemmes billeder i cms/media
npm install
npm run dev             # http://localhost:3000/admin
npm run import          # første gang: indholdet fra src/content/ ind i Payload
```

Byg websitet mod den lokale Payload fra roden: `PAYLOAD_URL=http://localhost:3000 npm run build`.

## Når datamodellen ændres

Felter, som websitet kræver, kræves ikke, når sektionen henter indholdet fra en samling (fx Case-mosaikkens cases, når der er valgt cases fra samlingen). Det styres med `custom: { valgfriHvis }` på feltet (`src/fields/paakraevet.ts`, `unless()` i `src/blocks/index.ts`).


Blokkene i `cms/src/blocks/index.ts` og zod-skemaet i `src/content.config.ts` skal have de samme felter.
Ændrer du et felt:

1. Ret blokken i `cms/src/blocks/index.ts` og skemaet og komponenten i Astro (`src/components/blocks/`).
2. `cd cms && npm run felter` opdaterer `src/blocks/paakraevet.json`: de felter, websitet kræver, og som CMS'et derfor kræver, før en side kan offentliggøres. CMS-buildet stopper (`npm run felter:tjek`), hvis filen ikke passer til skemaet.
3. `npm run migrate:create -- <navn>` laver en migration (kør den med `S3_*` sat). Commit den. Netlify kører den ved næste build.
4. `npm run generate:types` og `npm run generate:importmap`.
5. Ny sektionstype: kør `npm run blokbilleder`, så den får et forhåndsbillede i *Tilføj sektion*.

To konventioner holder formatet ens begge veje. Astro-loaderen (`src/lib/payload-loader.ts`) pakker dem ud igen:
- En liste af tekster (fx `body`) er i Payload et array med feltet `linje`.
- En liste af billeder (fx muleposerne) er et array med feltet `billede`.

## Bevis for at websitet er uændret

Se [docs/payload/sammenligning.md](../docs/payload/sammenligning.md): alle 266 filer i `dist/` og 81 skærmbilleder var ens før og efter flytningen.
