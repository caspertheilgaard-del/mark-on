#!/usr/bin/env node
/*
 * Tjekker, at en pull request, der retter indhold i src/content, også får rettelsen med i CMS'et.
 * Websitet bygges fra Payload, så en rettelse, der kun står i JSON-filerne, når aldrig websitet.
 *
 *   node scripts/tjek-cms-aendringer.mjs            sammenlign med origin/main
 *   node scripts/tjek-cms-aendringer.mjs <base>     sammenlign med en anden branch eller commit
 *
 * Reglerne:
 *   - en ny side i src/content/sider skal stå i cms/scripts/nye-sider.json (så CMS-buildet opretter den)
 *   - en rettet side eller site.json kræver en ny fil i cms/aendringer/; ændringerne i filen lagt på
 *     base-versionen af JSON-filerne skal give præcis PR'ens JSON-filer
 *   - alle filer i cms/aendringer/ skal have det rigtige format
 * Kører i GitHub Actions på hver PR (.github/workflows/cms-aendringer.yml) og kan køres lokalt.
 */
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { anvend, laesAendringer, lig, maalTekst, norm, valider } from './cms-aendringer.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const base = process.argv[2] || 'origin/main';
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const fejl = [];
const advarsler = [];

const mb = git('merge-base', base, 'HEAD').trim();
const aendrede = git('diff', '--name-status', '--no-renames', mb, 'HEAD')
  .trim()
  .split('\n')
  .filter(Boolean)
  .map((l) => {
    const [status, fil] = l.split('\t');
    return { status: status[0], fil };
  });

const visBase = (fil) => {
  try {
    return JSON.parse(git('show', `${mb}:${fil}`));
  } catch {
    return undefined;
  }
};
const visHead = (fil) => JSON.parse(fs.readFileSync(path.join(ROOT, fil), 'utf8'));

// 1. Formatet på alle ændringsfiler.
const alle = laesAendringer(path.join(ROOT, 'cms/aendringer'));
for (const { fil, data } of alle) fejl.push(...valider(fil, data));

// 2. PR'ens egne ændringsfiler (nye eller rettede).
const prFiler = new Set(aendrede.filter((a) => a.status !== 'D' && /^cms\/aendringer\/[^/]+\.json$/.test(a.fil)).map((a) => path.basename(a.fil)));
const prAendringer = alle.filter((a) => prFiler.has(a.fil));
for (const a of aendrede.filter((x) => x.status === 'M' && /^cms\/aendringer\/[^/]+\.json$/.test(x.fil))) {
  advarsler.push(`${a.fil} er rettet. Er filen allerede lagt ind i CMS'et (merget), så lav en ny fil i stedet.`);
}

// 3. Indholdsfiler i PR'en.
const SIDER = 'src/content/sider/';
const SITE = 'src/content/site/site.json';
const nyeSider = JSON.parse(fs.readFileSync(path.join(ROOT, 'cms/scripts/nye-sider.json'), 'utf8'));
const indhold = aendrede.filter((a) => a.fil.startsWith('src/content/') && a.fil.endsWith('.json'));
const rettede = [];
for (const a of indhold) {
  if (a.fil.startsWith(SIDER)) {
    const navn = path.basename(a.fil, '.json');
    if (a.status === 'A' && !nyeSider.includes(navn)) fejl.push(`${a.fil} er en ny side, men "${navn}" står ikke i cms/scripts/nye-sider.json, så den bliver aldrig oprettet i CMS'et.`);
    if (a.status === 'D') advarsler.push(`${a.fil} er slettet. Slet også siden i CMS'et (Payload → Sider), og fjern den fra cms/scripts/nye-sider.json, hvis den står der.`);
    if (a.status === 'M') {
      if (nyeSider.includes(navn) && !lig(visBase(a.fil), visHead(a.fil)) && prAendringer.length === 0) {
        advarsler.push(`${a.fil} står i nye-sider.json. Er siden allerede oprettet i CMS'et, kommer rettelsen kun med via en fil i cms/aendringer/.`);
      }
      rettede.push(a.fil);
    }
  } else if (a.fil === SITE) {
    if (a.status === 'M') rettede.push(a.fil);
  } else if (a.fil === 'src/content/faste-tekster.json') {
    advarsler.push('faste-tekster.json er rettet. Ret også teksten i CMS\'et i hånden (Payload → Indhold → Faste tekster), og skriv det i PR\'en.');
  } else if (a.fil === 'src/content/viderestillinger.json') {
    advarsler.push('viderestillinger.json er rettet. Ret også viderestillingen i CMS\'et i hånden (Payload → Indstillinger → Viderestillinger), og skriv det i PR\'en.');
  }
}

// 4. Læg PR'ens ændringer på base-versionen og sammenlign med PR'ens filer.
const sideFiler = fs.readdirSync(path.join(ROOT, SIDER)).filter((f) => f.endsWith('.json')).map((f) => SIDER + f);
const sim = new Map(); // fil -> simuleret indhold (base + ændringer)
const hent = (fil) => {
  if (!sim.has(fil)) sim.set(fil, visBase(fil));
  return sim.get(fil);
};
const sideFil = (url) => [...new Set([...sideFiler, ...rettede])].find((f) => (visBase(f) ?? {}).url === url);

if (rettede.length && prAendringer.length === 0) {
  fejl.push(
    `PR'en retter ${rettede.join(', ')}, men har ingen fil i cms/aendringer/. Websitet bygges fra CMS'et, så rettelsen kommer ikke med. ` +
      'Beskriv rettelsen i en ny fil i cms/aendringer/ (se cms/aendringer/README.md).',
  );
}
for (const { fil, data } of prAendringer) {
  for (const [i, a] of (data.aendringer ?? []).entries()) {
    // Flytning til samlingen Cases sker kun i CMS'et; JSON-filerne har ingen samling og ændres ikke.
    if (a.handling === 'flyt-til-cases') continue;
    let doc;
    let indholdsfil;
    if (a.side !== undefined) {
      indholdsfil = sideFil(a.side);
      if (!indholdsfil) {
        fejl.push(`${fil}, ændring ${i + 1}: ingen side på main har URL'en ${a.side}. Nye sider skal i cms/scripts/nye-sider.json i stedet.`);
        continue;
      }
      doc = hent(indholdsfil);
    } else if (a.case !== undefined) {
      const hits = [...new Set([...sideFiler, ...rettede])].flatMap((f) =>
        ((hent(f) ?? {}).blocks ?? []).filter((b) => b.type === 'caseList').flatMap((b) => (b.items ?? []).filter((x) => x.customer === a.case).map((x) => ({ f, x }))),
      );
      if (hits.length !== 1) {
        fejl.push(`${fil}, ændring ${i + 1}: ${hits.length ? 'flere' : 'ingen'} cases med kunden "${a.case}" i Case-gitteret på main.`);
        continue;
      }
      indholdsfil = hits[0].f;
      doc = hits[0].x;
    } else {
      indholdsfil = SITE;
      const site = hent(SITE);
      if (a.site === true) doc = site;
      else {
        const folk = (site?.staff ?? []).flatMap((g) => g.people ?? []).filter((p) => p.name === a.medarbejder);
        if (folk.length !== 1) {
          fejl.push(`${fil}, ændring ${i + 1}: ${folk.length ? 'flere' : 'ingen'} medarbejdere hedder "${a.medarbejder}" i site.json på main.`);
          continue;
        }
        doc = folk[0];
      }
    }
    if (!rettede.includes(indholdsfil)) rettede.push(indholdsfil);
    const r = await anvend(doc, a);
    if (r.status === 'konflikt') fejl.push(`${fil}, ændring ${i + 1} (${maalTekst(a)}): passer ikke med main: ${r.besked}`);
    if (r.status === 'allerede') advarsler.push(`${fil}, ændring ${i + 1} (${maalTekst(a)}): ændrer intet i forhold til main (${r.besked})`);
  }
}

const forskel = (a, b, sti = '') => {
  a = norm(a);
  b = norm(b);
  if (lig(a, b)) return null;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return `${sti || '(roden)'} har ${a.length} elementer efter ændringerne, men ${b.length} i PR'en`;
    for (let i = 0; i < a.length; i++) {
      const d = forskel(a[i], b[i], `${sti}[${i}]`);
      if (d) return d;
    }
  }
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const d = forskel(a[k], b[k], sti ? `${sti}.${k}` : k);
      if (d) return d;
    }
  }
  return `${sti || '(roden)'}: ${JSON.stringify(a)?.slice(0, 120)} efter ændringerne, men ${JSON.stringify(b)?.slice(0, 120)} i PR'en`;
};
if (prAendringer.length) {
  for (const fil of rettede) {
    const d = forskel(hent(fil), visHead(fil));
    if (d) fejl.push(`${fil} passer ikke med filerne i cms/aendringer/: ${d}. Ret ændringsfilen, så CMS'et får præcis det samme som JSON-filen.`);
  }
}

for (const a of advarsler) console.log(`Bemærk: ${a}`);
if (fejl.length) {
  console.error(`\nCMS-ændringer: ${fejl.length} fejl\n`);
  for (const f of fejl) console.error(`- ${f}`);
  console.error('\nSe cms/aendringer/README.md.');
  process.exit(1);
}
console.log(
  `CMS-ændringer: i orden (${prAendringer.length} ${prAendringer.length === 1 ? 'ændringsfil' : 'ændringsfiler'}, ` +
    `${indhold.length} ${indhold.length === 1 ? 'indholdsfil' : 'indholdsfiler'} rettet, ${alle.length} filer i cms/aendringer/ tjekket).`,
);
