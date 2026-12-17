# CMS-ændringer

Websitet (markon-dk) bygges fra Payload CMS, ikke fra JSON-filerne i `src/content/`. Retter en pull request kun JSON-filerne, ser rettelsen rigtig ud i deploy previewet, men den kommer aldrig ud på websitet.

Derfor skal en PR, der retter indhold, gøre to ting:

1. **Ret JSON-filen** som hidtil (`src/content/sider/*.json` eller `src/content/site/site.json`). Så ser deploy previewet rigtigt ud, og filerne passer stadig med CMS'et.
2. **Beskriv rettelsen i en ny fil i denne mappe.** CMS-buildet lægger den ind i Payload, når PR'en er merget.

PR-tjekket (`npm run tjek:cms`, kører også i GitHub Actions) lægger ændringsfilen på main's JSON-filer og kræver, at resultatet er præcis PR'ens JSON-filer.

## Nye sider

En ny side kræver ingen ændringsfil. Tilføj filnavnet (uden `.json`) til `cms/scripts/nye-sider.json`, så CMS-buildet opretter og udgiver siden.

## Filen

Én fil pr. opgave. Navnet består af små bogstaver, tal og bindestreger, gerne med ønskets nummer først, fx `47-titler-moed-holdet.json`. En fil, der er merget, må ikke rettes bagefter; lav en ny i stedet.

```json
{
  "beskrivelse": "Hvad og hvorfor, én sætning (ønske #47).",
  "aendringer": [
    { "handling": "saet", "side": "/kontakt/", "felt": "seo.description", "fra": "Gammel tekst", "til": "Ny tekst" }
  ]
}
```

Hver ændring har præcis ét mål:

| Mål | Rammer | JSON-fil |
| --- | --- | --- |
| `"side": "/kontakt/"` | siden med den URL (Payload → Sider) | `src/content/sider/<side>.json` |
| `"site": true` | menu, topbar, footer m.m. (Payload → Site) | `src/content/site/site.json` |
| `"medarbejder": "Lars Erdal"` | medarbejderen med det navn (Payload → Medarbejdere) | personen under `staff` i `site.json` |
| `"case": "Systematic"` | casen med den kunde (Payload → Cases; findes den ikke dér, kortet i Case-gitteret på siden) | kortet i Case-gitteret (`caseList`) på Inspiration; felterne hedder som i JSON-filen (`hoverText`, `result`, `href` …) |

### Handlinger

**`saet`: ret ét felt.**

- `felt`: stien til feltet.
- `fra`: værdien, som den står nu. Brug `null`, hvis feltet er tomt.
- `til`: den nye værdi, skrevet som i JSON-filen. En liste af afsnit skrives som en liste af tekster.

Sådan skrives en sti:

- Felterne adskilles med punktum.
- Et element i en liste vælges med `[nøgle=værdi]` eller med et tal.

```text
seo.description
blocks[heading=Spørgsmål om **firmajulegaver**].intro
blocks[heading=Spørgsmål om **firmajulegaver**].items[question=Hvornår skal vi bestille?].answer
blocks[2].body
menu[label=Merchandise].children
role                         (for en medarbejder)
```

**`indsaet-blok`: indsæt en sektion på en side.**

- `blok`: sektionen præcis som i sidens JSON. Den skal have en overskrift.
- `efter`: overskriften på sektionen før. Brug `null` for at sætte den øverst.

Findes en sektion af samme type med samme overskrift allerede, sker der ingenting.

**`fjern-blok`: fjern en sektion.**

- `overskrift`: overskriften på sektionen.
- `type`: sektionens type. Er valgfri, men nødvendig, hvis flere sektioner har samme overskrift.

**`flyt-til-cases`: flyt en case til samlingen Cases.** Kun med `"case"` (kunden, som i Case-gitteret), ingen andre felter.

```json
{ "handling": "flyt-til-cases", "case": "Bech-Bruun" }
```

- Casen oprettes i Payload → Cases ud fra kortet i Case-gitteret: kunde, resultat, tekst ved mouse-over (bliver *Kort tekst*), link, linktekst og billede. Står den kun i Case-mosaikken, bruges mosaikkens kort. Findes kunden allerede i Cases, bruges den.
- På hver side fjernes kortet fra Case-mosaikken og Case-gitteret, og casen sættes i sektionens *Cases fra samlingen*. Websitet viser først cases fra samlingen og så dem, der er skrevet direkte.
- Rækkefølgen holder derfor kun, når casene flyttes i den rækkefølge, de står (den første af dem, der er skrevet direkte). Ellers er det en konflikt.
- Mosaikken har kun ét tekstfelt fælles med gitteret: efter flytningen viser begge casens *Kort tekst*.
- JSON-filerne ændres ikke (de har ingen samling). PR-tjekket springer handlingen over.

### Billeder og videoer

Billeder og videoer kan godt stå i `til`, skrevet som stier i JSON-filen (fx `../../assets/images/x.avif` eller `/video/film.mp4`). CMS-buildet genbruger filen fra Medier eller Filer, hvis den findes med samme filnavn, og uploader den ellers.

## Hvad sker der i CMS'et

`cms/scripts/anvend-aendringer.ts` kører i CMS-buildet på main, efter `opret-nye-sider`:

- **Rettelser:** en værdi rettes kun, hvis den stadig står som `fra`. Har en redaktør ændret den i mellemtiden, røres den ikke. Det står som KONFLIKT i deploy-loggen, og filen prøves igen ved næste build.
- **Udgivelse:** sider og Site udgives med rettelsen. En kladde, der ikke er udgivet, får samme rettelse.
- **Når filen er lagt ind:** filen noteres i Payload → Indstillinger → Aktivitet ("CMS-ændring fra repoet") og bruges ikke igen.
- **Websitet:** bagefter skal markon-dk bygges (Trigger deploy, eller "Offentliggør ændringer" i CMS'et).

Deploy previews af CMS'et kører hverken migrationer eller disse scripts, fordi de bruger produktionsdatabasen.

## Det kan filen ikke

- **Faste tekster og viderestillinger:** ret dem i Payload i hånden, og skriv det i PR'en. Tjekket minder om det.
- **Sletning af en side:** slet den i Payload, og fjern den fra `nye-sider.json`.
- **Ændringer, der kun er kode** (komponenter, CSS, skema): de kræver ingen fil.
