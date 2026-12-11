import type { CollectionConfig, Endpoint, PayloadRequest } from 'payload'
import { isAdmin, isLoggedIn } from '../access'
import { tjekNetlifySignatur } from '../lib/netlifySignatur'

/*
 * Henvendelser fra websitets formularer (Kontakt og produktsiderne).
 *
 * Formularerne sendes stadig via Netlify Forms (uændret). Netlify kalder endpointet herunder ved hver
 * indsendelse (Forms → Form notifications → Outgoing webhook), med en JWS-signatur (src/lib/netlifySignatur.ts).
 * Henvendelsen gemmes her, og der sendes en mail til HENVENDELSER_TIL med et link til den i admin.
 * Kunden får ingen kvitteringsmail (MarkOns ønske, se CLAUDE.md).
 *
 * Netlifys body (antaget ud fra Netlify Docs, "Forms → Submissions API" og webhook-eksemplerne): JSON med
 *   { id, form_name, site_url, created_at, data: { <felterne>, ip, user_agent, referrer }, email?, name?, company?, ... }
 */

const FORMULARER: Record<string, string> = { tilbud: 'Kontakt', 'produkt-tilbud': 'Produktside', 'produkt-tilbud-klassisk': 'Produktside' }
// Felter, der gemmes for sig, og Netlifys egne felter, som ikke skal med i "Øvrige felter".
const KENDTE = new Set(['navn', 'name', 'virksomhed', 'firma', 'company', 'mail', 'email', 'telefon', 'phone', 'opgave', 'besked', 'message'])
const META = new Set(['ip', 'user_agent', 'referrer', 'form-name', 'form_name', 'bot-field'])

type Obj = Record<string, unknown>
const str = (v: unknown) => (Array.isArray(v) ? v.join(', ') : v == null ? '' : String(v)).trim()
const foerste = (d: Obj, ...keys: string[]) => keys.map((k) => str(d[k])).find(Boolean) ?? ''

export function henvendelseFraNetlify(body: Obj) {
  const data = (body.data && typeof body.data === 'object' ? body.data : {}) as Obj
  const formName = str(body.form_name || data['form-name'])
  const oevrige = Object.fromEntries(Object.entries(data).filter(([k, v]) => !KENDTE.has(k) && !META.has(k) && str(v) !== ''))
  return {
    formular: FORMULARER[formName] ? `${FORMULARER[formName]} (${formName})` : formName || 'Ukendt',
    navn: foerste(data, 'navn', 'name') || str(body.name),
    firma: foerste(data, 'virksomhed', 'firma', 'company') || str(body.company),
    mail: foerste(data, 'mail', 'email') || str(body.email),
    telefon: foerste(data, 'telefon', 'phone'),
    besked: foerste(data, 'opgave', 'besked', 'message'),
    oevrige,
    side: str(data.referrer),
    netlifyId: str(body.id) || undefined,
    modtaget: str(body.created_at) || new Date().toISOString(),
  }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

async function sendMail(req: PayloadRequest, h: ReturnType<typeof henvendelseFraNetlify>, id: number | string) {
  const til = process.env.HENVENDELSER_TIL?.trim()
  if (!til || !process.env.SMTP_HOST) return
  const base = (req.payload.config.serverURL || '').replace(/\/+$/, '')
  const link = `${base}/admin/collections/henvendelser/${id}`
  const linjer: [string, string][] = [
    ['Formular', h.formular],
    ['Navn', h.navn],
    ['Firma', h.firma],
    ['Mail', h.mail],
    ['Telefon', h.telefon],
    ['Besked', h.besked],
    ...Object.entries(h.oevrige).map(([k, v]) => [k.charAt(0).toUpperCase() + k.slice(1), str(v)] as [string, string]),
    ['Side', h.side],
  ]
  const vis = linjer.filter(([, v]) => v)
  try {
    await req.payload.sendEmail({
      to: til,
      ...(h.mail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(h.mail) ? { replyTo: h.mail } : {}),
      subject: `Ny henvendelse: ${h.firma || h.navn || str(h.oevrige.produkt) || h.mail || h.formular}`,
      text: `${vis.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nSe henvendelsen i CMS'et: ${link}`,
      html:
        `<table cellpadding="4" style="font-family:sans-serif;font-size:14px;color:#6B3A3A">${vis
          .map(([k, v]) => `<tr><td style="vertical-align:top"><b>${esc(k)}</b></td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
          .join('')}</table>` + `<p style="font-family:sans-serif;font-size:14px"><a href="${esc(link)}">Se henvendelsen i CMS'et</a></p>`,
    })
  } catch (err) {
    req.payload.logger.error({ err, msg: 'Henvendelse: mailen kunne ikke sendes' })
  }
}

/** POST /api/henvendelser/netlify: Netlifys udgående webhook. */
const netlifyWebhook: Endpoint = {
  path: '/netlify',
  method: 'post',
  handler: async (req) => {
    const raw = (await req.text?.()) ?? ''
    const tjek = tjekNetlifySignatur(req.headers.get('x-webhook-signature'), raw, process.env.NETLIFY_FORMS_SECRET)
    if (!tjek.ok) {
      req.payload.logger.warn(`Henvendelse afvist: ${tjek.grund}`)
      return Response.json({ fejl: 'Afvist' }, { status: 401 })
    }
    let body: Obj
    try {
      body = JSON.parse(raw)
    } catch {
      return Response.json({ fejl: 'Ugyldig JSON' }, { status: 400 })
    }
    const h = henvendelseFraNetlify(body)
    // Netlify kan sende samme indsendelse igen (fx ved timeout): gem den kun én gang.
    if (h.netlifyId) {
      const { totalDocs } = await req.payload.count({ collection: 'henvendelser' as never, where: { netlifyId: { equals: h.netlifyId } }, overrideAccess: true })
      if (totalDocs) return Response.json({ ok: true, dublet: true })
    }
    const doc = (await req.payload.create({
      collection: 'henvendelser' as never,
      data: { ...h, status: 'ny' } as never,
      overrideAccess: true,
      context: { kilde: 'netlify' },
    })) as { id: number | string }
    await sendMail(req, h, doc.id)
    return Response.json({ ok: true, id: doc.id })
  },
}

const laest = { readOnly: true } as const

export const Henvendelser: CollectionConfig = {
  slug: 'henvendelser',
  labels: { singular: 'Henvendelse', plural: 'Henvendelser' },
  admin: {
    useAsTitle: 'titel',
    defaultColumns: ['titel', 'formular', 'status', 'modtaget'],
    group: 'Kontakt',
    description: 'Fra formularerne på Kontakt og produktsiderne. Ret status og skriv en intern note. Kunden får ingen automatisk mail.',
  },
  defaultSort: '-modtaget',
  access: { read: isLoggedIn, create: () => false, update: isLoggedIn, delete: isAdmin },
  endpoints: [netlifyWebhook],
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data && ('firma' in data || 'navn' in data || 'mail' in data))
          data.titel = [data.firma, data.navn].filter(Boolean).join(', ') || data.mail || 'Henvendelse'
        return data
      },
    ],
  },
  fields: [
    { name: 'titel', type: 'text', admin: { hidden: true } },
    {
      type: 'row',
      fields: [
        {
          name: 'status',
          label: 'Status',
          type: 'select',
          required: true,
          defaultValue: 'ny',
          options: [
            { label: 'Ny', value: 'ny' },
            { label: 'Besvaret', value: 'besvaret' },
            { label: 'Afsluttet', value: 'afsluttet' },
          ],
        },
        { name: 'modtaget', label: 'Modtaget', type: 'date', index: true, admin: { ...laest, date: { pickerAppearance: 'dayAndTime', displayFormat: 'd. MMM yyyy HH:mm' } } },
      ],
    },
    { name: 'note', label: 'Intern note', type: 'textarea', admin: { description: 'Kun til jer. Fx hvem der har svaret, og hvad der er aftalt.' } },
    {
      type: 'collapsible',
      label: 'Fra formularen',
      fields: [
        { name: 'formular', label: 'Formular', type: 'text', admin: laest },
        {
          type: 'row',
          fields: [
            { name: 'navn', label: 'Navn', type: 'text', admin: laest },
            { name: 'firma', label: 'Firma', type: 'text', admin: laest },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'mail', label: 'Mail', type: 'text', admin: laest },
            { name: 'telefon', label: 'Telefon', type: 'text', admin: laest },
          ],
        },
        { name: 'besked', label: 'Besked', type: 'textarea', admin: laest },
        // Gemmes som JSON. Vises som en enkel liste (Payloads JSON-editor hentes fra et CDN og er tung).
        {
          name: 'oevrige',
          label: 'Øvrige felter',
          type: 'json',
          admin: { ...laest, components: { Field: '/components/OevrigeFelter#OevrigeFelter' }, description: 'Fx behov, produkt, antal og deadline.' },
        },
        { name: 'side', label: 'Sendt fra siden', type: 'text', admin: laest },
        { name: 'netlifyId', label: 'Netlify-id', type: 'text', index: true, admin: laest },
      ],
    },
  ],
}
