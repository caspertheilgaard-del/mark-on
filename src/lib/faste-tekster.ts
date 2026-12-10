/*
 * Faste tekster: {navn} i sidernes og Sites tekster erstattes med en værdi ved build, fx {telefon}.
 * Værdierne står i Payload (Indhold → Faste tekster) eller, uden PAYLOAD_URL, i
 * src/content/faste-tekster.json ({ "tekster": [{ "navn": "telefon", "vaerdi": "86 19 86 86" }] }).
 *
 * Kun krøllede parenteser med et navn af små bogstaver, tal, - og _ tæller. Pladsholdere i firkantede
 * parenteser som [ANTAL] rammes aldrig. Et ukendt navn stopper buildet med sidens adresse, så en
 * forkert tekst aldrig når websitet (CMS'et afviser det allerede ved udgivelse).
 * Samme mønster som TOKEN_RE i cms/src/fields/fasteTekster.ts.
 */
export const TOKEN_RE = /\{([a-z][a-z0-9_-]*)\}/g;

export type Tekster = Record<string, string>;

export function toTekster(rows: unknown): Tekster {
  const out: Tekster = {};
  if (!Array.isArray(rows)) return out;
  for (const r of rows as { navn?: unknown; vaerdi?: unknown }[]) {
    if (typeof r?.navn === 'string' && r.navn) out[r.navn] = typeof r.vaerdi === 'string' ? r.vaerdi : String(r.vaerdi ?? '');
  }
  return out;
}

/** Erstatter {navne} i alle tekster. Kaster en fejl med `where` (fx sidens url), hvis et navn ikke findes. */
export function replaceTokens<T>(value: T, tekster: Tekster, where: string): T {
  const unknown = new Set<string>();
  const walk = (v: unknown): unknown => {
    if (typeof v === 'string') {
      if (!v.includes('{')) return v;
      return v.replace(TOKEN_RE, (all, name: string) => {
        if (Object.prototype.hasOwnProperty.call(tekster, name)) return tekster[name];
        unknown.add(name);
        return all;
      });
    }
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  const out = walk(value) as T;
  if (unknown.size) {
    const list = [...unknown].map((n) => `{${n}}`).join(', ');
    throw new Error(
      `${where} bruger ${list}, som ikke findes i Faste tekster. Opret navnet (Payload → Indhold → Faste tekster, eller src/content/faste-tekster.json uden CMS), eller ret teksten.`,
    );
  }
  return out;
}
