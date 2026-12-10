import type { Endpoint, PayloadRequest } from 'payload'
import { gemBackup, lavBackup } from '../lib/backup'
import { rydOpAktivitet } from '../lib/aktivitet'
import { harCronHemmelighed } from '../lib/cron'
import { byggVentendePreview } from '../lib/preview'
import { harFuldAdgang, kanRedigere } from '../lib/toFaktor'

/*
 * Drift, kaldt af Netlifys planlagte funktioner (cms/netlify/functions/) med CRON_SECRET:
 *   GET /api/drift/koer-jobs   hvert 5. minut: planlagte udgivelser og flytninger (jobkøen) og ventende preview-builds
 *   GET /api/drift/backup      hver nat: backup til S3 (backup/AAAA-MM-DD.json), sletter backups > 30 dage
 *                              og aktivitet > 12 måneder
 * En indlogget bruger kan også køre køen (admin bruger ?koe=flytning til "Seneste flytning"), og en admin kan tage en backup.
 */

const json = (status: number, body: unknown) => Response.json(body, { status })
const isAdminUser = (req: PayloadRequest) => (req.user as { rolle?: string } | null)?.rolle === 'admin'

/** Job, der har stået som "i gang" i over 15 minutter, er blevet afbrudt (fx Netlifys tidsgrænse): prøv igen. */
async function genstartHaengende(req: PayloadRequest): Promise<number> {
  const graense = new Date(Date.now() - 15 * 60 * 1000).toISOString()
  const res = await req.payload.update({
    collection: 'payload-jobs',
    where: { and: [{ processing: { equals: true } }, { updatedAt: { less_than: graense } }] },
    data: { processing: false } as never,
    overrideAccess: true,
    depth: 0,
  })
  return res.docs.length
}

const koerJobs: Endpoint = {
  path: '/drift/koer-jobs',
  method: 'get',
  handler: async (req) => {
    const cron = harCronHemmelighed(req)
    if (!cron && !kanRedigere(req)) return json(401, { fejl: 'Ingen adgang' })
    const koe = typeof req.query?.koe === 'string' ? req.query.koe : undefined
    const genstartet = cron ? await genstartHaengende(req) : 0
    const res = await req.payload.jobs.run({ ...(koe ? { queue: koe } : { allQueues: true }), limit: 20, overrideAccess: true })
    // Preview: ændringer, der ventede på minuttet (src/lib/preview.ts), bygges senest her.
    const preview = cron ? await byggVentendePreview(req.payload).catch(() => false) : false
    return json(200, { ok: true, genstartet, preview, ...res })
  },
}

const backup: Endpoint = {
  path: '/drift/backup',
  method: 'get',
  handler: async (req) => {
    if (!harCronHemmelighed(req) && !(harFuldAdgang(req) && isAdminUser(req))) return json(401, { fejl: 'Ingen adgang' })
    const r = await gemBackup(await lavBackup(req.payload))
    const aktivitet = await rydOpAktivitet(req)
    req.payload.logger.info(`Backup gemt: ${r.sted} (${Math.round(r.bytes / 1024)} kB). Slettet: ${r.slettet.length} gamle backups, ${aktivitet} aktivitetsposter.`)
    return json(200, { ok: true, ...r, aktivitetSlettet: aktivitet })
  },
}

export const driftEndpoints: Endpoint[] = [koerJobs, backup]
