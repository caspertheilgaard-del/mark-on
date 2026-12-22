# MarkOn CMS (Payload 3)

Indholdet på MarkOn-websitet redigeres her. Websitet er stadig Astro (roden af repoet). Det henter
siderne, menuen, footeren og billederne fra Payload, når det bygges.

```
Redaktør → Payload (cms/, Next.js) → "Offentliggør ændringer" → Netlify build hook → Astro bygger sitet
                 │                                                         │
          Supabase Postgres + Supabase Storage (S3)             henter fra PAYLOAD_URL ved build
```

- **AI-ikon på billeder** (AI-forordningen, artikel 50): i højre side af et billede i *Medier* står feltet *AI*: *Ikke AI*, *Lavet med AI* eller *Ændret med AI*. Websitet viser så EU's standardikon i billedets øverste højre hjørne: "AI" eller "AI-MODIFICERET" (`src/components/AiMaerke.astro`, ikonerne i `src/assets/ai/`). Ændres feltet, bygges websitet. Almindelige fotos og beskæring er ikke AI. Skiftende billeder (fx toppen af Merchandise) får ikonet, hvis ét af billederne er AI.
- **Mapper i Medier og Filer**: *Ved Mappe* øverst til højre i listen viser mapperne; *Opret mappe* laver en ny. Et billede eller en fil flyttes ved at åbne den og vælge mappe (eller markere flere i listen). Mapper er kun til overblik i CMS'et: filnavn og adresse ændres ikke, så websitet viser billedet som før, og der bygges ikke, når noget kun flyttes. Kun Admin og Redaktør kan se og ændre mapperne.
- **Sider**: én side pr. URL. Den består af sektioner (25 bloktyper, de samme som i `src/content.config.ts`). En side kan ligge under en anden (*Overside*); så følger URL og brødkrummer med. Siden har to faner: *Indhold* (sektionerne) og *Teknisk* (URL, SEO, deling på LinkedIn og Facebook, menupunkt, typografi og brødkrummer).
- **Medier**: billeder. Alt-tekst er påkrævet. Fokuspunkt, tjek af format og nedskalering ved upload, forslag til alt-tekst med AI (se *Opsætning af nye funktioner*).
- **Filer**: kataloger (PDF) og videoer. Websitet kopierer dem til `/filer/` ved build.
- **Site**: logo, menu og mega menu, kontakt, footer og medarbejdergrupper (svarer til `src/content/site/site.json`).
- **Indhold**: samlinger, der skrives ét sted og vælges i sektionerne: Genbrugelige sektioner, Sideskabeloner, Cases, Medarbejdere, FAQ, Tags og Faste tekster. Astro-loaderen folder valgene ud, så websitet får samme form som før (se *Opsætning af nye funktioner*).
- **Brugere**: rollerne *Admin* (alt, også brugere, sletning af sider og aktivitetsloggen), *Redaktør* (redigere og udgive indhold) og *Preview* (kun læsning med API-nøgle, bruges af preview-sitet). To-trins-login kan slås til pr. bruger.
- **Henvendelser**: fra formularerne på websitet (via Netlify Forms), med status og intern note.
- **Kladder og versioner**: "Gem kladde" ændrer ikke websitet, men bygger preview-sitet med alle kladder (se *Pakke 6*). "Offentliggør ændringer" udgiver og kalder Netlifys build hook. Tidligere udgaver ligger under fanen Versioner.

## Opsætning, trin for trin

Der er to sites på Netlify:

| Netlify-site | Base directory | Hvad |
|---|---|---|
| **markon-dk** (findes) | *(roden)* | Astro-websitet |
| **markon-cms** (nyt) | `cms` | Payload admin og API |
| **markon-preview** (valgfrit) | *(roden)* | Samme Astro-website med alle kladder (se *Pakke 6: preview af kladder*) |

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
| `DATABASE_URI` | `postgresql://postgres.<ref>:<password>@aws-0-<region>.pooler.supabase.com:6543/postgres` **(hemmelig)** | Supabase → projektet → *Connect* (knappen øverst) → *Connection string* → **Transaction pooler** (port **6543**). Erstat `[YOUR-PASSWORD]` med databasens adgangskode. Har du glemt den: *Project Settings → Database → Reset database password*. Brug ikke *Session pooler* (port 5432): den giver højst 15 forbindelser, og når CMS'ets serverfunktioner har taget dem, fejler buildet med `EMAXCONNSESSION`, og admin bliver langsom. Brug heller ikke *Direct connection*, fordi Netlify ikke kan bruge IPv6. |
| `DB_POOL_MAX` | fx `5` (valgfri) | Højeste antal databaseforbindelser pr. kørende kopi af CMS'et. Standard er 5. |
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
| `S3_KLIENT_UPLOAD` | `1` | Filer i *Filer* (PDF og video, op til 50 MB) uploades direkte fra browseren til Supabase i stedet for gennem Netlify, som afviser kald over ca. 6 MB. Kræver, at bucketen tillader upload fra CMS'ets adresse (CORS), og at Supabases grænse pr. fil er mindst 50 MB (*Storage → Settings → Upload file size limit*; gratisplanen tillader højst 50 MB). Uden variablen kan der kun uploades filer under ca. 6 MB. |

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
| Links følger med | `CRON_SECRET` og den planlagte funktion `koer-jobs` (se *Jobkø* herunder). Når en udgivet side offentliggøres med en ny URL (eller dens overside flytter), retter CMS'et alle links til de gamle adresser (href-felter, canonical og `[tekst](/side/)` i tekster) i sider, genbrugelige sektioner, sideskabeloner, cases, FAQ og Site, også i kladder, uden at udgive kladderne. Undersiderne flytter med, og der laves 301-viderestillinger fra alle gamle adresser (gamle viderestillinger peger direkte på den nye adresse, så der ikke bliver kæder). Selve udgivelsen gemmer kun siden (under 1 sekund) og lægger resten i jobkøen; *Seneste flytning* i højre side viser *I gang …* og starter jobbet med det samme, og viser resultatet, når det er færdigt (en flytning med 5 undersider tog ca. 17 sekunder lokalt). Websitet bygges først, når jobbet er færdigt. Lukker man siden, kører jobbet ved næste kørsel af køen (højst 5 minutter). | Payload → Sider |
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
| Kataloger (PDF) og video | Ingen variabel. Upload under *Filer* (PDF, mp4, webm). Billeder og filer er adskilt, så de aldrig blandes, når man vælger. Linkfelter har *Vælg fil*, der indsætter `/filer/<filnavn>`. Ved build kopierer websitet alle filer til `/filer/` på sin egen adresse. Filen kommer derfor først på websitet ved næste build (uploades den, bygges websitet). Filer må højst fylde 50 MB. Netlify tager imod højst ca. 6 MB pr. upload, så større filer kræver `S3_KLIENT_UPLOAD`. Uploades en video under *Medier*, får redaktøren en dansk besked om at bruge *Filer*. | Payload → Filer |
| Video i toppen | Ingen. I *Billede i toppen* vælges *Video (uden lyd)*: en video fra *Filer* og et stillbillede (4:5). Videoen kører automatisk uden lyd og i ring oven på stillbilledet. Besøgende, der har slået animationer fra, ser kun stillbilledet. Hold videoen kort og lille. | Payload → Sider → Toppen |
| Klassisk produktside | Ingen. I sektionen *Produkt-top* vælges *Variant* = *klassisk*. Så kommer felterne frem: lille linje over overskriften, farver (navn og farvekode), overskrift på valgene og valg (fx pakning eller logometode), korte punkter, overskrift over detaljerne, specifikationer og fold-ud-afsnit. *Fakta* vises som nøgletal i toppen. Ingen pris og ingen kurv: formularen (Netlify-formularen `produkt-tilbud-klassisk`) sender farve, valg, antal, deadline og mail, og henvendelsen står under *Kontakt → Henvendelser* som *Produktside*. Galleriet skifter billede uden JavaScript (højst 8 billeder). Eksempel: `/merchandise/tyggegummi/`. Varianten *detaljer* viser kun specifikationer, fold-ud-afsnit og formularen, til en side med sin egen top (*Toppen*, evt. med nøgletal); overskriften bruges da kun som produktnavn i formularen og i produktlister og tæller ikke som H1. Eksempel: `/merchandise/tyggegummi-kombi/`. | Payload → Sider → Produkt-top |
| Nye sider fra repoet | Ingen. Importen kører kun, når CMS'et er tomt. Sider, der laves i repoet bagefter (fx Tyggegummi), står i `cms/scripts/nye-sider.json`, og CMS-buildet opretter dem med `npm run opret-nye-sider`: kun hvis ingen side har URL'en, udgivet, med overside ud fra URL'en og billeder genbrugt efter filnavn. Byg websitet bagefter (*markon-dk → Trigger deploy*). Slettes en af siderne i CMS'et, så fjern den også fra listen. | Netlify → **markon-cms** (byggeloggen: *Nye sider: …*) |
| Viderestillinger (301/302) | Ingen variabel. Websitet skriver de aktive i `dist/_redirects` ved build. Uden `PAYLOAD_URL` læses `src/content/viderestillinger.json`. Gamle adresser fra Sigurds migreringsplan kan lægges ind her. | Payload → Indstillinger → Viderestillinger |

### Pakke 5: kontakt, kampagner og drift

| Funktion | Variabel / manuelt trin | Hvor |
|---|---|---|
| Henvendelser fra formularerne | `NETLIFY_FORMS_SECRET` **(hemmelig)**: en lang tilfældig streng, fx `openssl rand -hex 32`. Uden den afviser CMS'et alle kald. Netlify: **markon-dk** (websitet) → *Site configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → HTTP POST request*: *Event* = *New form submission*, *Form* = *Any form*, *URL to notify* = `https://<markon-cms>.netlify.app/api/henvendelser/netlify`, *JWS secret token* = samme streng. Formularerne på websitet er uændrede (Netlify Forms). Henvendelserne står i *Kontakt → Henvendelser* med status (ny, besvaret, afsluttet) og intern note. | Netlify → **markon-cms** → *Environment variables* og **markon-dk** → *Notifications* |
| Mail om nye henvendelser | `HENVENDELSER_TIL`, fx `salg@markon.as` (flere adskilles med komma). Kræver `SMTP_*` ovenfor. Mailen har indholdet, *Svar til* = kundens mail og et link til henvendelsen i CMS'et. Kunden får ingen kvitteringsmail. Uden variablen gemmes henvendelsen kun i CMS'et. | Netlify → **markon-cms** → *Environment variables* |
| Banner øverst på websitet | Ingen variabel. *Site → Banner*: *Vis banneret*, tekst (med **fed**, *kursiv* og link), valgfrit link, start og slut (dansk tid). Offentliggør Site, så bygges websitet. Efter *slut* forsvinder banneret straks for de besøgende (et lille script) og helt ved næste build. Et banner, der først starter senere, ligger klar og vises fra *start*. | Payload → Site → *Banner* |
| Google Tag Manager og cookiebanner | Ingen variabel. Casper opretter: 1) en container i Google Tag Manager (tagmanager.google.com → *Opret konto* → container af typen *Web*) og skriver ID'et (`GTM-…`) i *Site → Tracking*; 2) et cookiebanner hos **Cookiebot** (cookiebot.com, domænet markon.dk; ID'et står under *Settings → Your scripts* som *Domain Group ID*) eller **Cookie Information** (cookieinformation.com, domænet sættes op der; intet ID i CMS'et). I GTM: brug skabelonen fra udbyderen (*Cookiebot CMP* eller *Cookie Information CMP*) eller lad udbyderens script styre samtykket, og sæt GA4/Ads-tags til at kræve samtykke. Websitet sætter selv Google Consent Mode v2 til *nægtet* (undtagen `security_storage`) før cookiebanneret og GTM. Tomme felter = intet indsat. Aldrig i preview-buildet. | Payload → Site → *Tracking* |
| Sikkerhed: Netlify-variabler kun i produktion | Sæt `DATABASE_URI`, `PAYLOAD_SECRET`, `S3_*`, `CRON_SECRET`, `ADMIN_NULSTIL_*` og de andre hemmelige variabler på **markon-cms** med *Scopes/Deploy contexts* = **Production** alene (ikke *Deploy Previews*, *Branch deploys* eller *Local development*). Buildet kører `npm run migrate`, nødadgangen og importen: et deploy preview af en pull request må aldrig køre migrationer eller kode fra en branch mod produktionsdatabasen. Skal deploy previews virke, så giv dem deres egen database (fx en Supabase-branch) i konteksten *Deploy Previews*. | Netlify → **markon-cms** → *Site configuration → Environment variables* → variablen → *Edit* → *Deploy contexts* |
| Sikkerhed: bucketen er privat | Bucketen (`medier`) skal forblive **privat** (*Public bucket* slået fra). Ud over billeder og filer ligger de natlige backups under `backup/`, og de indeholder henvendelser med navne, mails og telefonnumre (persondata). Websitet henter billeder og filer gennem CMS'et ved build, så det behøver ikke en offentlig bucket. | Supabase → *Storage* → `medier` → *Edit bucket* |
| Sikkerhed: nødadgang | `ADMIN_NULSTIL_EMAIL` og `ADMIN_NULSTIL_ADGANGSKODE` sættes kun, når nogen ikke kan logge ind, og **slettes lige efter** (se *Kan ikke logge ind*). | Netlify → **markon-cms** → *Environment variables* |
| Sikkerhed: drift-endpoints | `/api/drift/koer-jobs` og `/api/drift/backup` kører med `CRON_SECRET` (GET eller POST, fra de planlagte funktioner). En indlogget bruger kan kun kalde dem med POST og ikke fra et link på en anden side (CSRF). | Ingen variabel |
| Sikkerhed: links og filer | Linkfelter godtager kun `/…`, `#…`, `https://`, `http://`, `mailto:` og `tel:` (dansk fejl i admin), og websitets skema afviser andet, så et link som `javascript:` aldrig kommer på websitet. I *Filer* skal endelsen passe til filtypen (`.pdf`, `.mp4` eller `.webm`), og websitet kopierer kun sådanne filer til `/filer/`. | Payload → linkfelter og Filer |
| Planlagt udgivelse | `CRON_SECRET` og den planlagte funktion `koer-jobs` (se *Jobkø*). På en side, en genbrugelig sektion eller Site: pilen ved *Offentliggør ændringer* → *Planlæg udgivelse*, vælg dato og tid. Udgivelsen bygger websitet som en manuel udgivelse og kører også flytning, kvalitetstjek og aktivitetslog. Kan siden ikke udgives (fx kvalitetstjekket), forbliver den kladde, og fejlen står i Netlifys funktionslog. | Payload → Sider |
| Jobkø (planlagte udgivelser og flytninger) | `CRON_SECRET` **(hemmelig)**: en lang tilfældig streng (mindst 16 tegn), fx `openssl rand -hex 32`, på **markon-cms**. Den planlagte funktion `cms/netlify/functions/koer-jobs.mts` kører hvert 5. minut og kalder `/api/drift/koer-jobs` med hemmeligheden (Netlify finder den selv via `[functions]` i `cms/netlify.toml`; tjek under *Logs → Functions*, at `koer-jobs` står med *Scheduled*). Job, der er afbrudt (fx Netlifys tidsgrænse), prøves igen efter 15 minutter. Payloads eget endpoint `/api/payload-jobs/run` virker også med `Authorization: Bearer <CRON_SECRET>`. Planlagte funktioner kører kun på det udgivne deploy. | Netlify → **markon-cms** → *Environment variables* og *Logs → Functions* |
| Kvalitetstjek ved udgivelse | Ingen. En side kan kun offentliggøres, når interne links (der starter med `/`) peger på udgivne sider (eller en aktiv viderestilling), alle valgte billeder har alt-tekst, og ingen links mangler tekst eller adresse (også `[tekst]()` i tekster). Fejlene står i en dansk liste og ved felterne. Kladder tjekkes ikke. Kun én H1 tjekkes som før. | Payload → Sider |
| To-trins-login (TOTP) | Ingen for at bruge det: hver bruger kan slå det til under sin profil (*Autentificeringsapp → Opsæt*: scan QR-koden med fx Google Authenticator eller Microsoft Authenticator, og tast koden). Så skal den 6-cifrede kode tastes efter adgangskoden, før admin og API'et kan bruges. `KRAEV_2FA=1` på **markon-cms**: alle brugere, der logger ind i admin (rollerne *Admin* og *Redaktør*; redaktører læser også henvendelser med persondata), skal slå det til; de sendes til opsætningen og kan ikke andet, før det er gjort. Det gælder ikke brugeren *Preview*, som ikke kan logge ind. Mistet telefon: nødadgangen (*Kan ikke logge ind* herunder) slår to-trins-login fra for brugeren. For mange forkerte koder låser kontoen som forkerte adgangskoder. Bygget med pluginet `payload-totp` (3.0.7). | Payload → din bruger; Netlify → **markon-cms** → *Environment variables* |
| Automatisk backup | `CRON_SECRET` (som ovenfor) og S3-variablerne. Den planlagte funktion `cms/netlify/functions/backup.mts` kører hver nat kl. 02:17 UTC (03:17/04:17 dansk tid) og gemmer alt indhold (alle samlinger og globaler, udgivet + nyeste kladde, uden adgangskoder) i bucketen som `backup/AAAA-MM-DD.json`. Backups ældre end 30 dage slettes. Billeder og filer ligger allerede i bucketen. Tag en backup nu: `npm run backup` (lokalt uden `S3_BUCKET`: `cms/backup/`). **Gendan**: `npm run gendan -- backup/2026-12-10.json` med `cms/.env` pegende på databasen (filen kan ligge lokalt eller i bucketen). Den spørger først (skriv `GENDAN`) og **erstatter alt indhold** med backuppens; brugere slettes ikke, og nye brugere fra backuppen skal have ny adgangskode (*Glemt adgangskode* eller nødadgangen). Byg websitet bagefter. | Netlify → **markon-cms**; lokalt `cms/` |
| Aktivitetslog | Ingen. *Indstillinger → Aktivitet* (kun admin): hvem der har oprettet, ændret, gemt kladde, udgivet, flyttet eller slettet hvad (med link og ændrede felter, aldrig værdier eller adgangskoder), og logins. Kan ikke rettes. Poster ældre end 12 måneder slettes i den natlige backup. | Payload → Indstillinger → Aktivitet |

### Pakke 6: preview af kladder

Redaktøren trykker *Gem kladde*, og efter 1-2 minutter kan hele websitet ses med alle kladder på et separat preview-site. Linket kan sendes til andre, fx kunden. Det offentlige website (markon-dk) viser stadig kun udgivet indhold.

**Sådan bruges det i admin:** på hver side står boksen *Forhåndsvisning* øverst i højre side: linket til siden på preview-sitet, *Åbn*, *Kopiér link* og status (*Preview er opdateret (bygget …)* eller *Preview bygges … (ca. 1-2 min)*). Ikonet ved siden af *Gem kladde* åbner også siden på preview-sitet (også på Site). Preview-sitet viser alle sider med deres seneste kladde, også sider, der aldrig er udgivet, og en mørk bjælke nederst: *Forhåndsvisning med kladder fra CMS'et*.

**Opsætning (én gang):**

1. **Bruger til preview.** Payload → *Indstillinger → Brugere → Opret ny*: navn *Preview*, en mail (fx `preview@markon.as`, den bruges ikke til mails), en lang tilfældig adgangskode, rollen **Preview**. Gem. Sæt flueben i *Aktiver API-nøgle* (*Enable API Key*), tryk *Generer* og kopiér nøglen, og gem igen. Rollen Preview kan kun læse (også kladder), ikke ændre noget, ikke læse henvendelser og ikke logge ind i admin. API-nøgler kan kun slås til for rollen Preview, og kun af en admin; en nøgle på en anden bruger giver ingen adgang og fjernes ved næste CMS-build (`npm run flyt-til-samlinger` skriver det i loggen). Skiftes Preview-brugeren til en anden rolle, fjernes nøglen. Preview-brugeren kan ikke ændre noget, heller ikke sin egen adgangskode eller mail. At nøglen sættes, skiftes eller fjernes, står i aktivitetsloggen (*API-nøgle ændret*, aldrig selve nøglen). To-trins-login og `KRAEV_2FA` gælder ikke for nøglen (den er ikke et login).
2. **Netlify, nyt site:** *Add new site → Import an existing project →* repoet `caspertheilgaard-del/mark-on`. *Site name*: `markon-preview` (eller et hemmeligt navn, se herunder). *Branch*: `main`. *Base directory*: tomt (roden). Build-kommando `npm run build` og publish-mappe `dist` kommer fra `netlify.toml` (som for markon-dk).
3. **Miljøvariabler på markon-preview** (*Site configuration → Environment variables*):

| Variabel | Værdi | Hvor |
|---|---|---|
| `PAYLOAD_URL` | `https://<markon-cms>.netlify.app` (uden `/` til sidst) | Samme som på markon-dk. |
| `PAYLOAD_DRAFTS` | `true` | Slår preview til: kladder, bjælken *Forhåndsvisning*, noindex på alle sider, `robots.txt` med `Disallow: /`, tom sitemap og llms.txt, ingen tracking (GTM og cookiebanner). |
| `PAYLOAD_API_KEY` | Nøglen fra trin 1 **(hemmelig)** | Payload → *Brugere → Preview → API-nøgle*. Uden den, eller med en forkert nøgle, stopper preview-buildet med en dansk fejl (så det aldrig stille viser et preview uden kladder). |

4. **Build hook på markon-preview:** Netlify → **markon-preview** → *Site configuration → Build & deploy → Continuous deployment → Build hooks → Add build hook*. Navn fx *Payload preview*, branch `main`. Kopiér URL'en.
5. **Miljøvariabler på markon-cms** (*Site configuration → Environment variables*), og deploy CMS'et igen:

| Variabel | Værdi | Hvor |
|---|---|---|
| `NETLIFY_PREVIEW_HOOK_URL` | `https://api.netlify.com/build_hooks/<id>` **(hemmelig)** | Build hooket fra trin 4 (på markon-preview, ikke markon-dk). Uden den bygges preview ikke af sig selv (boksen siger det). |
| `PREVIEW_SITE_URL` | `https://markon-preview.netlify.app` (uden `/` til sidst) | Preview-sitets adresse (*Site overview* på markon-preview). Uden den viser boksen *Forhåndsvisning* kun en kort forklaring, og knappen ved *Gem kladde* er væk. |

**Hvornår bygges preview?** Når en kladde gemmes eller noget udgives, slettes eller ændres på sider, genbrugelige sektioner og Site, og når cases, medarbejdere, FAQ, tags, filer, viderestillinger eller faste tekster ændres (alt, der også bygger websitet). Autosave er ikke slået til; kommer det, starter det ikke builds. Højst ét build pr. minut: gemmer man flere gange inden for et minut, bygges der én gang til, når minuttet er gået. Det gør boksen *Forhåndsvisning*, mens siden er åben (den spørger hvert 15. sekund), og ellers jobkøen hvert 5. minut (kræver `CRON_SECRET`, se *Jobkø*). Tidspunktet for sidste build står i en skjult global (`preview-status`). Netlify bygger ét build ad gangen pr. site og sætter resten i kø, så et build, der allerede kører, afbrydes ikke.

**Beskyttelse:** preview-sitet har noindex på alle sider (også `X-Robots-Tag` fra `netlify.toml`) og `robots.txt` med `Disallow: /`, så det kommer ikke i Google. Men alle med linket kan se kladderne. Vælg derfor én af to:
- **Adgangskode (anbefalet):** Netlify → **markon-preview** → *Site configuration → Access & security → Visitor access → Password protection* (kræver Netlifys Pro-plan). Send adgangskoden sammen med linket. Boksen i CMS'et kan så ikke læse byggetidspunktet og skriver i stedet *Preview blev startet … og er sikkert opdateret*.
- **Hemmeligt navn:** giv sitet et navn, der ikke kan gættes, fx `markon-preview-7k2q9x` (*Site configuration → Site details → Change site name*), og sæt `PREVIEW_SITE_URL` til det.

`preview-status.json` på preview-sitet indeholder kun byggetidspunktet (`{"bygget":"…"}`), intet andet.

## Kan ikke logge ind

- **Siden hopper tilbage til login uden fejl:** `PAYLOAD_PUBLIC_SERVER_URL` skal være præcis CMS'ets adresse, `https://markon-cms.netlify.app`, ikke markon-dk og uden `/` til sidst. (Koden fjerner nu selv en `/` til sidst og godkender altid markon-cms.netlify.app.)
- **Glemt adgangskode, og der kommer ingen mail:** mails kræver `SMTP_*` ovenfor. Indtil da kan du nulstille i buildet:
  1. Netlify → **markon-cms** → *Environment variables*: sæt `ADMIN_NULSTIL_EMAIL` (din mail) og `ADMIN_NULSTIL_ADGANGSKODE` (ny adgangskode, mindst 12 tegn, **hemmelig**).
  2. *Deploys → Trigger deploy → Deploy site*. Loggen skriver `Nødadgang: ny adgangskode sat for …` (eller *oprettet som Admin*, hvis brugeren ikke fandtes).
  3. Log ind, og **slet de to variabler** igen. Skift gerne adgangskoden under din bruger.
  Nødadgangen slår også to-trins-login fra for brugeren (fx hvis telefonen med koden er væk), fjerner en eventuel API-nøgle og logger brugeren ud alle steder. Slå to-trins-login til igen under din bruger.
  `ADMIN_NULSTIL_*` skal slettes lige efter brug: så længe de står der, sætter hvert deploy adgangskoden igen og logger brugeren ud.
- **"Kontoen er låst":** efter for mange forkerte forsøg. Nulstillingen ovenfor låser også op.
- **Logget ind, men intet kan gemmes eller udgives** (felterne kan ses, men *Gem kladde* og *Offentliggør ændringer* fejler): CMS'et er åbnet på en anden adresse end `https://markon-cms.netlify.app` (eller `PAYLOAD_PUBLIC_SERVER_URL`), fx et deploy preview som `deploy-preview-…--markon-cms.netlify.app`. Payload afviser så login-cookien ved gem. En rød bjælke øverst i admin siger det og linker til den rigtige adresse. Bruger I et eget domæne til CMS'et, så sæt `PAYLOAD_PUBLIC_SERVER_URL` til det. Er adressen rigtig, så tjek rollen (*Preview* kan aldrig rette) og to-trins-login (koden skal være tastet).

## CMS'et er langsomt, eller buildet fejler med EMAXCONNSESSION

- **`EMAXCONNSESSION` / `max clients reached in session mode`:** `DATABASE_URI` bruger Supabase' *Session pooler* (port 5432), og puljen på 15 forbindelser er fyldt af CMS'ets serverfunktioner. Skift `DATABASE_URI` til *Transaction pooler* (port 6543, se tabellen ovenfor), og tryk *Trigger deploy* på **markon-cms**. Buildet venter selv op til 3 minutter på en ledig forbindelse (`npm run vent-paa-db`), før det giver op.
- **Admin er langsom:** hver side i admin laver 15-50 databasekald (målt lokalt). Står Netlifys serverfunktioner i USA og databasen i Europa, koster hvert kald en tur over Atlanten, og så tager en side flere sekunder. Sæt serverfunktionerne i samme region som databasen: find regionen i Supabase (*Project Settings → General*, fx *Central EU (Frankfurt)* = `eu-central-1`), og vælg den samme i Netlify → **markon-cms** → *Site configuration → Build & deploy → Functions → Functions region*. Tryk derefter *Trigger deploy*. Indstillingen virker først fra næste deploy.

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
