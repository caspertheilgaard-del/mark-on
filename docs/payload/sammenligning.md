# Payload CMS: bevis for at websitet er uændret

Sammenligning lavet 4. december 2026 på branchen `claude/payload-cms`.

## Metode
1. **Før:** `npm run build` på `main` (indhold fra JSON-filerne i `src/content/`).
2. **Import:** `cd cms && npm run import` flyttede alle sider, Site og billeder ind i Payload (lokal Postgres 16).
3. **Efter:** `PAYLOAD_URL=http://localhost:3000 npm run build`. Astro henter alt fra Payload, og zod-skemaet tjekker indholdet.
4. Hele `dist/` blev sammenlignet fil for fil, og alle sider blev fotograferet i 1440, 834 og 390 px før og efter og sammenlignet pixel for pixel.

## Resultat

| Tjek | Resultat |
|---|---|
| Importens optælling | 27 sider, 134 sektioner og 71 billeder i både filerne og Payload (115 steder, hvor billeder bruges) |
| Billedfiler i Payload | 71 af 71 byte for byte ens med originalerne |
| HTML | 27 af 27 sider byte for byte ens |
| Hele `dist/` (HTML, CSS, JS, optimerede billeder) | 266 af 266 filer byte for byte ens (`diff -rq` uden forskelle) |
| Skærmbilleder | 81 af 81 pixel for pixel ens (27 sider × 3 bredder) |
| Build uden `PAYLOAD_URL` (JSON som før) | 266 af 266 filer ens |

Ét skærmbillede (Employer branding, 1440 px) afveg i første kørsel, fordi et billede stadig var ved at blive indlæst, da billedet blev taget. Taget om med ventetid på billederne var det ens, og HTML'en var ens hele tiden.

## Udgivelse, kladder og roller (testet mod den lokale Payload)
- "Gem kladde": den offentlige API og websitet viser stadig den udgivne tekst, og build hook kaldes ikke.
- "Offentliggør ændringer": build hook kaldes én gang (`trigger_title=Payload: sider udgivet (/tak/)`), og et nyt Astro-build viser ændringen.
- Udgivelse af Site kalder også build hook. Importen kalder den ikke.
- Hver gemning giver en version (Versioner-fanen).
- Den første bruger bliver admin. En redaktør får 403 ved oprettelse af brugere og ved sletning af sider.
- Migrationen `cms/src/migrations/20261204_083602_initial.ts` opretter skemaet (177 tabeller) i en tom database, og importen virker bagefter med `NODE_ENV=production`.

## Kontaktark (toppen af hver side, før | efter)
- [1440 px](sammenligning-1440.jpg)
- [834 px](sammenligning-834.jpg)
- [390 px](sammenligning-390.jpg)

## Admin
- [Sider](admin-sider.jpg), [en side med sektioner](admin-side.jpg), [Medier](admin-medier.jpg)

## Alle skærmbilleder (side og bredde)
```
firmagaver-1440                               1440x4781   ens
firmagaver-390                                390x8706   ens
firmagaver-834                                834x6237   ens
firmagaver_barselsgaver-1440                  1440x3617   ens
firmagaver_barselsgaver-390                   390x5778   ens
firmagaver_barselsgaver-834                   834x4819   ens
firmagaver_gaveregn-1440                      1440x3590   ens
firmagaver_gaveregn-390                       390x5823   ens
firmagaver_gaveregn-834                       834x4707   ens
firmagaver_jubilaeumsgaver-1440               1440x3932   ens
firmagaver_jubilaeumsgaver-390                390x6614   ens
firmagaver_jubilaeumsgaver-834                834x5251   ens
firmagaver_kundegaver-1440                    1440x5037   ens
firmagaver_kundegaver-390                     390x9239   ens
firmagaver_kundegaver-834                     834x6712   ens
firmagaver_saesongaver-1440                   1440x4947   ens
firmagaver_saesongaver-390                    390x8840   ens
firmagaver_saesongaver-834                    834x6737   ens
firmajulegaver-1440                           1440x5011   ens
firmajulegaver-390                            390x9314   ens
firmajulegaver-834                            834x6796   ens
firmatoej-1440                                1440x4806   ens
firmatoej-390                                 390x8795   ens
firmatoej-834                                 834x6200   ens
firmatoej_accessories-1440                    1440x4732   ens
firmatoej_accessories-390                     390x8388   ens
firmatoej_accessories-834                     834x6490   ens
firmatoej_arbejdstoej-med-logo-1440           1440x4937   ens
firmatoej_arbejdstoej-med-logo-390            390x8703   ens
firmatoej_arbejdstoej-med-logo-834            834x6662   ens
firmatoej_jakker-med-logo-1440                1440x4570   ens
firmatoej_jakker-med-logo-390                 390x8119   ens
firmatoej_jakker-med-logo-834                 834x6344   ens
firmatoej_logo-og-broderi-1440                1440x2790   ens
firmatoej_logo-og-broderi-390                 390x4310   ens
firmatoej_logo-og-broderi-834                 834x3713   ens
firmatoej_profiltoej-1440                     1440x4988   ens
firmatoej_profiltoej-390                      390x8853   ens
firmatoej_profiltoej-834                      834x6712   ens
firmatoej_sport-og-fritid-1440                1440x4928   ens
firmatoej_sport-og-fritid-390                 390x8600   ens
firmatoej_sport-og-fritid-834                 834x6654   ens
forside-1440                                  1440x5469   ens
forside-390                                   390x9108   ens
forside-834                                   834x6826   ens
inspiration-1440                              1440x2123   ens
inspiration-390                               390x3489   ens
inspiration-834                               834x3150   ens
inspiration_bech-bruun-1440                   1440x3658   ens
inspiration_bech-bruun-390                    390x7000   ens
inspiration_bech-bruun-834                    834x4472   ens
kontakt-1440                                  1440x4895   ens
kontakt-390                                   390x7851   ens
kontakt-834                                   834x5845   ens
merchandise-1440                              1440x5453   ens
merchandise-390                               390x9004   ens
merchandise-834                               834x6739   ens
merchandise_employer-branding-1440            1440x4423   ens (genoptaget med ventetid på billeder; første forsøg fangede et billede midt i indlæsningen)
merchandise_employer-branding-390             390x7670   ens
merchandise_employer-branding-834             834x5211   ens
merchandise_en-lille-ekstra-ting-1440         1440x3458   ens
merchandise_en-lille-ekstra-ting-390          390x5735   ens
merchandise_en-lille-ekstra-ting-834          834x4784   ens
merchandise_krus-med-logo-1440                1440x3962   ens
merchandise_krus-med-logo-390                 390x7030   ens
merchandise_krus-med-logo-834                 834x5354   ens
merchandise_messer-og-events-1440             1440x4699   ens
merchandise_messer-og-events-390              390x6892   ens
merchandise_messer-og-events-834              834x6056   ens
merchandise_rebranding-1440                   1440x4932   ens
merchandise_rebranding-390                    390x8859   ens
merchandise_rebranding-834                    834x6634   ens
merchandise_specialproduktion-1440            1440x4991   ens
merchandise_specialproduktion-390             390x8737   ens
merchandise_specialproduktion-834             834x6693   ens
om-os-1440                                    1440x6029   ens
om-os-390                                     390x9314   ens
om-os-834                                     834x7265   ens
tak-1440                                      1440x943    ens
tak-390                                       390x1394   ens
tak-834                                       834x1119   ens

81 skærmbilleder sammenlignet, 0 afviger
```
