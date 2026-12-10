/*
 * Fælles for alle kald til Payload ved build (payload-loader.ts, viderestillinger, filer).
 *
 * Preview-buildet (Netlify-sitet markon-preview) sætter PAYLOAD_DRAFTS=true og PAYLOAD_API_KEY:
 *  - alle kald får `draft=true` (seneste kladde af hvert dokument, også sider, der aldrig er udgivet),
 *  - og `Authorization: users API-Key <nøgle>` (kladder kan kun læses med adgang).
 * Uden PAYLOAD_DRAFTS sendes ingen nøgle, og kun udgivet indhold hentes, som før.
 */

export const isDraftBuild = () => process.env.PAYLOAD_DRAFTS === 'true';

/** Headers til Payload. Kun i preview: nøglen. Preview uden nøgle stopper buildet (ellers viser preview stille kun udgivet indhold). */
export function payloadHeaders() {
  if (!isDraftBuild()) return {};
  const key = process.env.PAYLOAD_API_KEY?.trim();
  if (!key) throw new Error('PAYLOAD_DRAFTS=true kræver PAYLOAD_API_KEY (API-nøglen fra brugeren "Preview" i CMS\'et).');
  return { Authorization: `users API-Key ${key}` };
}

/** Tilføjer draft=true i preview. */
export function withDraft(url) {
  if (!isDraftBuild()) return url;
  return `${url}${url.includes('?') ? '&' : '?'}draft=true`;
}

/** fetch mod Payload med preview-nøgle og draft=true, når det er preview. */
export function payloadFetch(url) {
  return fetch(withDraft(url), { headers: payloadHeaders() });
}

let keyCheck;
/** Kun i preview: tjekker én gang, at nøglen virker. En forkert nøgle ville ellers stille give et preview uden kladder. */
export function checkPreviewKey(base) {
  if (!isDraftBuild()) return Promise.resolve();
  keyCheck ??= (async () => {
    const res = await fetch(`${base}/api/users/me`, { headers: payloadHeaders() });
    const me = res.ok ? (await res.json()).user : null;
    if (!me) throw new Error(`PAYLOAD_API_KEY virker ikke (Payload svarede ${res.status}). Tjek nøglen på brugeren "Preview" i CMS'et.`);
  })();
  return keyCheck;
}
