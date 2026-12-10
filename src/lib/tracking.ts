import type { CollectionEntry } from 'astro:content';

/*
 * Google Tag Manager med Google Consent Mode v2 og evt. et cookiebanner (Site → Tracking).
 * Rækkefølgen i <head>: 1) samtykke-standard (alt nægtet, undtagen security_storage),
 * 2) cookiebannerets script (Cookiebot eller Cookie Information), som opdaterer samtykket, 3) GTM.
 * Uden GTM-ID returneres intet, så websitet er præcis som før.
 */

type Site = CollectionEntry<'site'>['data'];

const GTM_RE = /^GTM-[A-Z0-9]{4,12}$/;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function tracking(site: Site) {
  const id = site.tracking?.gtmId?.trim();
  if (!id || !GTM_RE.test(id)) return undefined;
  const consent =
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}" +
    "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'," +
    "functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',wait_for_update:500});" +
    "gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);";
  const gtm =
    "(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});" +
    "var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;" +
    `j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`;
  const cmpId = site.tracking?.cmpId?.trim();
  let cmp: { id: string; src: string; attrs: Record<string, string> } | undefined;
  if (site.tracking?.cmp === 'cookiebot' && cmpId && UUID_RE.test(cmpId))
    cmp = { id: 'Cookiebot', src: 'https://consent.cookiebot.com/uc.js', attrs: { 'data-cbid': cmpId, 'data-culture': 'DA', type: 'text/javascript' } };
  else if (site.tracking?.cmp === 'cookieinformation')
    cmp = { id: 'CookieConsent', src: 'https://policy.app.cookieinformation.com/uc.js', attrs: { 'data-culture': 'DA', 'data-gcm-version': '2.0', type: 'text/javascript' } };
  return { consent, gtm, cmp, noscript: `https://www.googletagmanager.com/ns.html?id=${id}` };
}
