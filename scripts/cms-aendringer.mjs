/*
 * CMS-ændringer: små, præcise rettelser af indhold, der allerede ligger i Payload.
 *
 * Websitet bygges fra Payload (PAYLOAD_URL). En rettelse i JSON-filerne i src/content når derfor ikke
 * websitet af sig selv. En pull request, der retter indhold, lægger også en fil i cms/aendringer/
 * (se cms/aendringer/README.md). Filen bruges to steder:
 *   - scripts/tjek-cms-aendringer.mjs (PR-tjek): ændringerne lagt på main's JSON skal give PR'ens JSON
 *   - cms/scripts/anvend-aendringer.ts (CMS-buildet på main): ændringerne lægges ind i Payload
 * Begge steder gælder: en værdi rettes kun, hvis den stadig er "fra". Er den allerede "til", er ændringen
 * lavet; er den noget tredje, har nogen rettet den i CMS'et, og så springes ændringen over.
 *
 * Modulet er rent JavaScript uden afhængigheder, så det kan bruges både fra roden og fra cms/.
 */
import fs from 'fs';
import path from 'path';

export const HANDLINGER = ['saet', 'indsaet-blok', 'fjern-blok', 'flyt-til-cases'];

/** Flyt en case fra sektionerne (Case-mosaik og Case-gitter) til samlingen Cases. Påvirker kun CMS'et, ikke JSON-filerne. */
export const FLYT_TIL_CASES = 'flyt-til-cases';

/** En case i Case-gitteret har andre feltnavne i JSON-filen end i samlingen Cases i CMS'et. */
export const CASE_FELTER = { hoverText: 'text' };

/** Læs alle ændringsfiler i en mappe (README og filer, der ikke er .json, springes over). */
export function laesAendringer(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((fil) => ({ fil, data: JSON.parse(fs.readFileSync(path.join(dir, fil), 'utf8')) }));
}

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

/** Hvad en ændring rammer, som tekst til logs og fejl. */
export function maalTekst(a) {
  if (typeof a.side === 'string') return `siden ${a.side}`;
  if (a.site === true) return 'Site';
  if (typeof a.medarbejder === 'string') return `medarbejderen ${a.medarbejder}`;
  if (typeof a.case === 'string') return `casen ${a.case}`;
  return 'ukendt mål';
}

/** Tjek formatet på én ændringsfil. Returnerer en liste af fejl på dansk (tom = i orden). */
export function valider(fil, data) {
  const fejl = [];
  const f = (t) => fejl.push(`${fil}: ${t}`);
  if (!/^[a-z0-9][a-z0-9-]*\.json$/.test(fil)) f('filnavnet må kun have små bogstaver, tal og bindestreger (fx 47-titler-moed-holdet.json).');
  if (!isObj(data)) return [`${fil}: filen skal være et JSON-objekt.`];
  if (typeof data.beskrivelse !== 'string' || !data.beskrivelse.trim()) f('"beskrivelse" mangler (hvad og hvorfor, én sætning).');
  if (!Array.isArray(data.aendringer)) {
    f('"aendringer" skal være en liste (den må være tom, hvis PR\'en kun retter filerne, og beskrivelsen siger hvorfor).');
    return fejl;
  }
  data.aendringer.forEach((a, i) => {
    const n = `ændring ${i + 1}`;
    if (!isObj(a)) return f(`${n} skal være et objekt.`);
    if (!HANDLINGER.includes(a.handling)) return f(`${n}: "handling" skal være en af ${HANDLINGER.join(', ')}.`);
    const maal = ['side', 'site', 'medarbejder', 'case'].filter((k) => a[k] !== undefined);
    if (maal.length !== 1) return f(`${n}: angiv præcis ét mål: "side" (URL), "site": true, "medarbejder" (navn) eller "case" (kunde).`);
    if (a.case !== undefined && (typeof a.case !== 'string' || !a.case.trim())) f(`${n}: "case" skal være kundens navn.`);
    if (a.side !== undefined && (typeof a.side !== 'string' || !/^\/([a-z0-9-]+\/)*$/.test(a.side))) f(`${n}: "side" skal være en URL som /kontakt/.`);
    if (a.site !== undefined && a.site !== true) f(`${n}: "site" skal være true.`);
    if (a.medarbejder !== undefined && (typeof a.medarbejder !== 'string' || !a.medarbejder.trim())) f(`${n}: "medarbejder" skal være et navn.`);
    if (a.handling === 'saet') {
      if (typeof a.felt !== 'string' || !a.felt) f(`${n}: "felt" mangler (fx "seo.description" eller "blocks[heading=Spørgsmål om **firmajulegaver**].intro").`);
      else {
        try {
          parseSti(a.felt);
        } catch (e) {
          f(`${n}: ${e.message}`);
        }
      }
      if (!('fra' in a)) f(`${n}: "fra" mangler (værdien, som den står nu; null hvis feltet er tomt).`);
      if (!('til' in a)) f(`${n}: "til" mangler.`);
      if ('fra' in a && 'til' in a && lig(a.fra, a.til)) f(`${n}: "fra" og "til" er ens.`);
    }
    if (a.handling === 'indsaet-blok' || a.handling === 'fjern-blok') {
      if (a.side === undefined) f(`${n}: ${a.handling} virker kun på en side ("side").`);
    }
    if (a.handling === 'indsaet-blok') {
      if (!isObj(a.blok) || typeof a.blok.type !== 'string') f(`${n}: "blok" skal være sektionen, som den står i sidens JSON (med "type").`);
      else if (typeof a.blok.heading !== 'string' || !a.blok.heading) f(`${n}: sektionen skal have en overskrift ("heading"), så den kan genkendes.`);
      if (!('efter' in a)) f(`${n}: "efter" mangler (overskriften på sektionen før, eller null for øverst).`);
      else if (a.efter !== null && typeof a.efter !== 'string') f(`${n}: "efter" skal være en overskrift eller null.`);
    }
    if (a.handling === 'fjern-blok') {
      if (typeof a.overskrift !== 'string' && typeof a.type !== 'string') f(`${n}: angiv "overskrift" (og evt. "type") på sektionen, der skal fjernes.`);
    }
    if (a.handling === FLYT_TIL_CASES && a.case === undefined) f(`${n}: ${FLYT_TIL_CASES} skal have "case" (kundens navn, som i Case-gitteret).`);
  });
  return fejl;
}

// ---------- Stier: "seo.description", "blocks[2].body", "blocks[heading=Om **os**].cards[heading=Lager].body" ----------

/** Del en sti op i led. Et led er { navn, vaelg? } hvor vaelg er { indeks } eller { noegle, vaerdi }. */
export function parseSti(sti) {
  const led = [];
  let i = 0;
  while (i < sti.length) {
    const m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(sti.slice(i));
    if (!m) throw new Error(`stien "${sti}" kan ikke læses ved "${sti.slice(i)}".`);
    const del = { navn: m[0] };
    i += m[0].length;
    if (sti[i] === '[') {
      const slut = sti.indexOf(']', i);
      if (slut < 0) throw new Error(`stien "${sti}" mangler "]".`);
      const indhold = sti.slice(i + 1, slut);
      if (/^\d+$/.test(indhold)) del.vaelg = { indeks: Number(indhold) };
      else {
        const lig = indhold.indexOf('=');
        if (lig < 1) throw new Error(`stien "${sti}": "[${indhold}]" skal være et tal eller noegle=værdi.`);
        del.vaelg = { noegle: indhold.slice(0, lig), vaerdi: indhold.slice(lig + 1) };
      }
      i = slut + 1;
    }
    led.push(del);
    if (i < sti.length) {
      if (sti[i] !== '.') throw new Error(`stien "${sti}" har et uventet tegn ved "${sti.slice(i)}".`);
      i++;
    }
  }
  if (!led.length) throw new Error('stien er tom.');
  if (led.at(-1).vaelg) throw new Error(`stien "${sti}" skal slutte med et feltnavn, ikke et valg i en liste.`);
  return led;
}

/**
 * Gør en værdi sammenlignelig på tværs af JSON-filerne og Payload:
 * Payloads id, blockName og tomme felter fjernes, blockType hedder type, og tekstlinjer ({ linje }) bliver strenge.
 */
export function norm(v) {
  if (Array.isArray(v)) {
    const ud = v.map(norm);
    if (ud.length && ud.every((x) => isObj(x) && Object.keys(x).length === 1 && typeof x.linje === 'string')) return ud.map((x) => x.linje);
    return ud;
  }
  if (isObj(v)) {
    const ud = {};
    for (const [k, x] of Object.entries(v)) {
      if (k === 'id' || k === 'blockName' || x === null || x === undefined) continue;
      ud[k === 'blockType' ? 'type' : k] = norm(x);
    }
    return ud;
  }
  return v === undefined ? null : v;
}

export function lig(a, b) {
  return JSON.stringify(sorter(norm(a))) === JSON.stringify(sorter(norm(b)));
}
function sorter(v) {
  if (Array.isArray(v)) return v.map(sorter);
  if (isObj(v)) return Object.fromEntries(Object.keys(v).sort().map((k) => [k, sorter(v[k])]));
  return v;
}

/**
 * Står værdien i dokumentet (nu) stadig som forventet? Alt, der står i "forventet", skal stå i "nu";
 * felter, som kun findes i nu (Payloads standardværdier, tomme felter), betyder ikke noget.
 */
export function passer(nu, forventet) {
  nu = norm(nu);
  forventet = norm(forventet);
  const tom = (v) => v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0) || (isObj(v) && Object.keys(v).length === 0);
  if (tom(forventet)) return tom(nu);
  if (Array.isArray(forventet)) return Array.isArray(nu) && nu.length === forventet.length && forventet.every((f, i) => passer(nu[i], f));
  if (isObj(forventet)) return isObj(nu) && Object.keys(forventet).every((k) => passer(nu[k], forventet[k]));
  return nu === forventet;
}

/** Find containeren og nøglen, som stien peger på. Kaster en fejl med en forklaring, hvis noget ikke findes. */
export function find(rod, sti) {
  const led = parseSti(sti);
  let cur = rod;
  for (let i = 0; i < led.length - 1; i++) cur = trin(cur, led[i], sti);
  return { container: cur, noegle: led.at(-1).navn };
}
function trin(cur, del, sti) {
  if (!isObj(cur)) throw new Error(`"${sti}": "${del.navn}" findes ikke.`);
  const v = cur[del.navn];
  if (!del.vaelg) {
    if (v === undefined || v === null) throw new Error(`"${sti}": "${del.navn}" findes ikke.`);
    return v;
  }
  if (!Array.isArray(v)) throw new Error(`"${sti}": "${del.navn}" er ikke en liste.`);
  if ('indeks' in del.vaelg) {
    if (del.vaelg.indeks >= v.length) throw new Error(`"${sti}": "${del.navn}" har kun ${v.length} elementer.`);
    return v[del.vaelg.indeks];
  }
  const { noegle, vaerdi } = del.vaelg;
  const hits = v.filter((x) => String(norm(x)?.[noegle] ?? '') === vaerdi);
  if (hits.length === 0) throw new Error(`"${sti}": intet i "${del.navn}" har ${noegle} = "${vaerdi}".`);
  if (hits.length > 1) throw new Error(`"${sti}": flere i "${del.navn}" har ${noegle} = "${vaerdi}"; brug et tal i stedet.`);
  return hits[0];
}

const blokMatch = (b, overskrift, type) => {
  const n = norm(b);
  return (overskrift === undefined || n.heading === overskrift) && (type === undefined || n.type === type);
};

/**
 * Læg én ændring på et dokument (en side, Site eller en medarbejder) i JSON- eller Payload-form.
 * konverter(værdi, feltnavn) laver værdien om til dokumentets form (identitet for JSON-filerne).
 * Returnerer { status: 'udfoert' | 'allerede' | 'konflikt', besked }. Dokumentet ændres på stedet.
 * @param {any} doc
 * @param {any} a
 * sammenlign(værdi, feltnavn) laver "fra" og "til" om til dokumentets form uden at oprette noget (i Payload slås
 * billeder op efter filnavn); som standard bruges konverter.
 * @param {(v: any, noegle: string) => Promise<any>} [konverter]
 * @param {(v: any, noegle: string) => Promise<any>} [sammenlign]
 * @returns {Promise<{ status: 'udfoert' | 'allerede' | 'konflikt', besked: string }>}
 */
export async function anvend(doc, a, konverter = async (v, _noegle) => v, sammenlign = konverter) {
  if (a.handling === 'saet') {
    let hit;
    try {
      hit = find(doc, a.felt);
    } catch (e) {
      return { status: 'konflikt', besked: e.message };
    }
    const nu = hit.container[hit.noegle];
    const som = async (v) => (v === null ? null : sammenlign(v, hit.noegle));
    if (passer(nu, await som(a.til))) return { status: 'allerede', besked: `${a.felt} er allerede rettet.` };
    if (!passer(nu, await som(a.fra))) return { status: 'konflikt', besked: `${a.felt} er hverken "fra" eller "til" (står nu som ${JSON.stringify(norm(nu))}).` };
    hit.container[hit.noegle] = a.til === null ? null : await konverter(a.til, hit.noegle);
    return { status: 'udfoert', besked: `${a.felt} rettet.` };
  }
  const blokke = doc.blocks;
  if (!Array.isArray(blokke)) return { status: 'konflikt', besked: 'siden har ingen sektioner.' };
  if (a.handling === 'indsaet-blok') {
    const navn = `${a.blok.type} "${a.blok.heading}"`;
    if (blokke.some((b) => blokMatch(b, a.blok.heading, a.blok.type))) return { status: 'allerede', besked: `sektionen ${navn} findes allerede.` };
    let pos = 0;
    if (a.efter !== null) {
      const idx = blokke.filter((b) => blokMatch(b, a.efter));
      if (idx.length !== 1) return { status: 'konflikt', besked: `${idx.length === 0 ? 'ingen' : 'flere'} sektioner har overskriften "${a.efter}".` };
      pos = blokke.indexOf(idx[0]) + 1;
    }
    blokke.splice(pos, 0, (await konverter([a.blok], 'blocks'))[0]);
    return { status: 'udfoert', besked: `sektionen ${navn} indsat.` };
  }
  if (a.handling === 'fjern-blok') {
    const hits = blokke.filter((b) => blokMatch(b, a.overskrift, a.type));
    if (hits.length === 0) return { status: 'allerede', besked: 'sektionen er allerede væk.' };
    if (hits.length > 1) return { status: 'konflikt', besked: 'flere sektioner passer; angiv også "type".' };
    blokke.splice(blokke.indexOf(hits[0]), 1);
    return { status: 'udfoert', besked: `sektionen "${a.overskrift ?? a.type}" fjernet.` };
  }
  return { status: 'konflikt', besked: `ukendt handling ${a.handling}.` };
}
