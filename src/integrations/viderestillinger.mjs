import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { payloadFetch } from '../lib/payload-api.mjs';

/*
 * Viderestillinger (301/302) til Netlify: skrives i dist/_redirects, når websitet er bygget.
 *
 * - PAYLOAD_URL sat: hentes fra samlingen "viderestillinger" i Payload (kun aktive).
 * - Ellers: src/content/viderestillinger.json, en liste af { fra, til, type, aktiv }.
 *
 * Regler, der ikke kan bruges (fra uden "/" foran, tomt mål, løkker, samme "fra" to gange),
 * springes over med en advarsel i byggeloggen. Findes der allerede en _redirects (fra public/),
 * bevares dens linjer øverst. Netlify bruger den første regel, der passer.
 */

const JSON_FILE = 'src/content/viderestillinger.json';

async function load(root, logger) {
  const url = process.env.PAYLOAD_URL?.replace(/\/$/, '');
  if (!url) {
    const file = path.join(root, JSON_FILE);
    return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
  }
  const res = await payloadFetch(`${url}/api/viderestillinger?limit=0&pagination=false&depth=0`);
  if (res.status === 404) {
    logger.warn('Payload har ingen viderestillinger (samlingen findes ikke endnu).');
    return [];
  }
  if (!res.ok) throw new Error(`Payload svarede ${res.status} på viderestillinger`);
  return (await res.json()).docs ?? [];
}

/** "/gammel-side" og "/gammel-side/" er den samme adresse for Netlify. */
const key = (p) => p.replace(/\/+$/, '') || '/';

/** Rensede regler uden fejl og løkker. Eksporteres, så CMS'et og tests kan bruge samme regler. */
export function cleanRedirects(list, warn = () => {}) {
  const rules = [];
  const seen = new Set();
  for (const r of list) {
    if (!r || r.aktiv === false) continue;
    const fra = String(r.fra ?? '').trim();
    const til = String(r.til ?? '').trim();
    const type = Number(r.type) === 302 ? 302 : 301;
    if (!fra.startsWith('/') || /\s/.test(fra)) { warn(`Springer over: "${fra}" skal starte med / og må ikke have mellemrum.`); continue; }
    if (!til || /\s/.test(til) || !(til.startsWith('/') || /^https?:\/\//.test(til))) { warn(`Springer over: ${fra} har et ugyldigt mål "${til}".`); continue; }
    if (key(fra) === key(til)) { warn(`Springer over: ${fra} peger på sig selv.`); continue; }
    if (seen.has(key(fra))) { warn(`Springer over: ${fra} er viderestillet to gange. Den første bruges.`); continue; }
    seen.add(key(fra));
    rules.push({ fra, til, type });
  }
  // Løkker: følg kæden fra hver regel. Kommer den tilbage til en adresse, den har været på, er det en løkke.
  const next = new Map(rules.map((r) => [key(r.fra), r.til.startsWith('/') ? key(r.til) : null]));
  const inLoop = new Set();
  for (const r of rules) {
    const visited = [];
    let cur = key(r.fra);
    while (cur && next.has(cur) && !visited.includes(cur)) { visited.push(cur); cur = next.get(cur); }
    if (cur && visited.includes(cur)) visited.slice(visited.indexOf(cur)).forEach((k) => inLoop.add(k));
  }
  return rules.filter((r) => {
    if (!inLoop.has(key(r.fra))) return true;
    warn(`Springer over: ${r.fra} -> ${r.til} giver en løkke.`);
    return false;
  });
}

export default function viderestillinger() {
  let root = process.cwd();
  return {
    name: 'markon-viderestillinger',
    hooks: {
      'astro:config:done': ({ config }) => { root = fileURLToPath(config.root); },
      'astro:build:done': async ({ dir, logger }) => {
        const rules = cleanRedirects(await load(root, logger), (m) => logger.warn(m));
        if (!rules.length) return;
        const file = path.join(fileURLToPath(dir), '_redirects');
        const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trimEnd() + '\n\n' : '';
        // "!" (force): viderestil, også hvis der ligger en side på den gamle adresse.
        const lines = rules.map((r) => `${r.fra}  ${r.til}  ${r.type}!`);
        fs.writeFileSync(file, `${existing}# Viderestillinger fra CMS'et\n${lines.join('\n')}\n`);
        logger.info(`Skrev ${rules.length} viderestillinger til _redirects`);
      },
    },
  };
}
