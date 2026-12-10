import type { Endpoint, GlobalConfig, Payload, PayloadRequest } from 'payload'
import { kanRedigere } from './toFaktor'

/*
 * Preview af kladder (Netlify-sitet markon-preview, bygget med PAYLOAD_DRAFTS=true).
 *
 * - NETLIFY_PREVIEW_HOOK_URL: build hook på markon-preview. Kaldes, når en kladde gemmes, og når noget udgives
 *   eller ændres (sider, genbrugelige sektioner, Site og samlingerne uden kladder). Uden den bygges preview ikke.
 * - PREVIEW_SITE_URL: preview-sitets adresse. Giver knappen "Forhåndsvisning" og boksen i højre side på siderne.
 *
 * Højst ét kald pr. minut: kommer der flere ændringer inden for et minut, noteres det ("venter"), og der kaldes
 * én gang til, når minuttet er gået. Det gør boksen "Forhåndsvisning" (den spørger hvert 15. sekund, mens den
 * er åben), og ellers jobkøens planlagte funktion (hvert 5. minut). Tidspunkterne står i en skjult global.
 */

export const PREVIEW_VINDUE_MS = 60_000
const clean = (u?: string) => (u || '').trim().replace(/\/+$/, '')
export const previewHookUrl = () => clean(process.env.NETLIFY_PREVIEW_HOOK_URL)
export const previewSiteUrl = () => clean(process.env.PREVIEW_SITE_URL)

/** Skjult global med tidspunktet for sidste kald af preview-hooket. Ikke i aktivitetsloggen. */
export const PreviewStatus: GlobalConfig = {
  slug: 'preview-status',
  label: 'Preview-status',
  admin: { hidden: true },
  access: { read: () => false, update: () => false },
  fields: [
    { name: 'sidstKaldt', type: 'date' },
    { name: 'venter', type: 'checkbox', defaultValue: false },
    { name: 'grund', type: 'text' },
  ],
}

type Status = { sidstKaldt?: string | null; venter?: boolean | null; grund?: string | null }

async function hentStatus(payload: Payload, req?: PayloadRequest): Promise<Status> {
  return (await payload.findGlobal({ slug: 'preview-status' as never, depth: 0, overrideAccess: true, req })) as Status
}

async function gemStatus(payload: Payload, data: Status, req?: PayloadRequest) {
  await payload.updateGlobal({ slug: 'preview-status' as never, data: data as never, depth: 0, overrideAccess: true, req, context: { skipBuildHook: true } })
}

/** Kalder hooket nu og noterer tidspunktet. */
async function kald(payload: Payload, grund: string, req?: PayloadRequest): Promise<boolean> {
  const url = previewHookUrl()
  if (!url) return false
  await gemStatus(payload, { sidstKaldt: new Date().toISOString(), venter: false, grund }, req)
  try {
    const title = encodeURIComponent(`Payload preview: ${grund}`)
    const res = await fetch(`${url}${url.includes('?') ? '&' : '?'}trigger_title=${title}`, { method: 'POST' })
    if (!res.ok) payload.logger.error(`Netlify preview-hook svarede ${res.status}`)
    else payload.logger.info(`Preview-build startet (${grund})`)
    return res.ok
  } catch (err) {
    payload.logger.error({ err, msg: 'Netlify preview-hook kunne ikke kaldes' })
    return false
  }
}

/** Byg preview (højst én gang pr. minut; ellers noteres det, og der bygges, når minuttet er gået). */
export async function triggerPreview(req: PayloadRequest, grund: string) {
  if (!previewHookUrl() || req.context?.skipBuildHook) return
  // Autosave er ikke slået til, men skulle det komme, må det ikke starte builds.
  if (req.query?.autosave === 'true' || req.query?.autosave === true) return
  try {
    const st = await hentStatus(req.payload, req)
    const sidst = st.sidstKaldt ? Date.parse(st.sidstKaldt) : 0
    if (Date.now() - sidst >= PREVIEW_VINDUE_MS) await kald(req.payload, grund, req)
    else if (!st.venter) await gemStatus(req.payload, { ...st, venter: true, grund }, req)
  } catch (err) {
    req.payload.logger.error({ err, msg: 'Preview kunne ikke startes' })
  }
}

/** Står der en ændring og venter, og er minuttet gået: byg nu. Kaldes af boksen "Forhåndsvisning" og jobkøen. */
export async function byggVentendePreview(payload: Payload): Promise<boolean> {
  if (!previewHookUrl()) return false
  const st = await hentStatus(payload)
  const sidst = st.sidstKaldt ? Date.parse(st.sidstKaldt) : 0
  if (!st.venter || Date.now() - sidst < PREVIEW_VINDUE_MS) return false
  return kald(payload, st.grund || 'ventende ændringer')
}

/** preview-status.json fra preview-sitet (kun byggetidspunktet). null, hvis den ikke kan hentes (fx bag adgangskode). */
async function hentBygget(site: string): Promise<string | null> {
  try {
    const res = await fetch(`${site}/preview-status.json`, { cache: 'no-store', signal: AbortSignal.timeout(4000) })
    if (!res.ok) return null
    const j = (await res.json()) as { bygget?: unknown }
    return typeof j.bygget === 'string' && !Number.isNaN(Date.parse(j.bygget)) ? j.bygget : null
  } catch {
    return null
  }
}

export type PreviewSvar = {
  opsat: boolean
  hook?: boolean
  link?: string
  /** opdateret | bygges | ukendt | ikke-bygget */
  tilstand?: 'opdateret' | 'bygges' | 'ukendt' | 'ikke-bygget'
  bygget?: string | null
  sidstKaldt?: string | null
  aendret?: string | null
}

/**
 * GET /api/preview/status?side=<id>: link til siden på preview-sitet og om preview er bygget efter sidens seneste
 * ændring. Bygger også ventende ændringer, når minuttet er gået.
 */
export const previewStatusEndpoint: Endpoint = {
  path: '/preview/status',
  method: 'get',
  handler: async (req) => {
    if (!kanRedigere(req)) return Response.json({ fejl: 'Ingen adgang' }, { status: 401 })
    const site = previewSiteUrl()
    if (!site) return Response.json({ opsat: false } satisfies PreviewSvar)

    await byggVentendePreview(req.payload).catch((err) => req.payload.logger.error({ err, msg: 'Ventende preview kunne ikke startes' }))

    const id = typeof req.query?.side === 'string' ? req.query.side : undefined
    const side = id
      ? ((await req.payload
          .findByID({ collection: 'sider', id, depth: 0, draft: true, overrideAccess: true, disableErrors: true, select: { url: true, updatedAt: true } as never })
          .catch(() => null)) as { url?: string; updatedAt?: string } | null)
      : null
    const [bygget, st] = await Promise.all([hentBygget(site), hentStatus(req.payload)])
    const aendret = side?.updatedAt ?? null
    const t = (s?: string | null) => (s ? Date.parse(s) : 0)

    let tilstand: PreviewSvar['tilstand']
    if (bygget && t(bygget) >= t(aendret)) tilstand = 'opdateret'
    else if (st.venter || (st.sidstKaldt && t(st.sidstKaldt) >= t(aendret))) {
      // Kaldt efter ændringen. Uden preview-status.json (fx bag adgangskode) gættes: et build tager 1-2 minutter.
      tilstand = !bygget && Date.now() - t(st.sidstKaldt) > 4 * 60_000 && !st.venter ? 'ukendt' : 'bygges'
    } else tilstand = 'ikke-bygget'

    return Response.json({
      opsat: true,
      hook: Boolean(previewHookUrl()),
      link: `${site}${side?.url ?? '/'}`,
      tilstand,
      bygget,
      sidstKaldt: st.sidstKaldt ?? null,
      aendret,
    } satisfies PreviewSvar)
  },
}
