/*
 * Enkel formatering i tekster fra CMS'et og JSON-filerne:
 *   **ord**          -> <b>ord</b>  (Bold 700)
 *   *ord*            -> <i>ord</i>
 *   [tekst](adresse) -> <a href="adresse">tekst</a>
 *     Adressen skal starte med /, #, https://, http://, mailto: eller tel:. Andet vises som skrevet.
 *     Eksterne links (http/https) får rel="noopener" og åbner i samme fane.
 * Resten escapes. Tekster uden markering giver præcis samme HTML som før.
 */

const SAFE_URL = /^(\/|#|https?:\/\/|mailto:|tel:)/i;

function inline(esc: string): string {
  return esc
    .replace(/\[([^\]\n]+?)\]\(([^()\s]+)\)/g, (all, label: string, url: string) => {
      if (!SAFE_URL.test(url)) return all;
      const ext = /^https?:\/\//i.test(url) ? ' rel="noopener"' : '';
      return `<a href="${url}"${ext}>${label}</a>`;
    })
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^*\w])\*(?=\S)([^*\n]*?\S)\*(?![*\w])/g, '$1<i>$2</i>');
}

/** Overskrifter: gør **ord** til <b>ord</b> (og *kursiv* og links). Resten escapes som hidtil. */
export function rich(text: string): string {
  const esc = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  return inline(esc);
}

/**
 * Brødtekst: samme formatering, men escapet præcis som Astro escaper {tekst} (også '),
 * så afsnit uden markering giver samme HTML som før.
 */
export function richText(text: string): string {
  const esc = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/'/g, '&#39;')
    .replace(/"/g, '&quot;');
  return inline(esc);
}

/** Teksten uden markering (til SEO, strukturerede data og llms.txt): **fed**, *kursiv* og [tekst](adresse) -> tekst. */
export function plainText(s = ''): string {
  return s
    .replace(/\[([^\]\n]+?)\]\(([^()\s]+)\)/g, (all, label: string, url: string) => (SAFE_URL.test(url) ? label : all))
    .replace(/\*\*/g, '')
    .replace(/(^|[^*\w])\*(?=\S)([^*\n]*?\S)\*(?![*\w])/g, '$1$2')
    .replace(/\s+/g, ' ')
    .trim();
}
