import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook, PayloadRequest } from 'payload'
import { triggerPreview } from '../lib/preview'

/*
 * Når en side eller Site udgives ("Offentliggør ændringer", ikke "Gem kladde"), kaldes Netlifys build hook,
 * så Astro-sitet bygges igen med det nye indhold. URL'en står i NETLIFY_BUILD_HOOK_URL.
 * Importscriptet slår kaldet fra med req.context.skipBuildHook.
 * Planlagte udgivelser (Payloads job schedulePublish) går gennem de samme hooks, så de bygger også.
 *
 * Preview (src/lib/preview.ts): hver gang websitet bygges, bygges preview-sitet også, og "Gem kladde" bygger kun
 * preview-sitet (NETLIFY_PREVIEW_HOOK_URL, højst én gang pr. minut).
 */
export async function triggerBuild(req: PayloadRequest, reason: string) {
  await triggerPreview(req, reason)
  const url = process.env.NETLIFY_BUILD_HOOK_URL
  if (!url || req.context?.skipBuildHook) return
  try {
    const title = encodeURIComponent(`Payload: ${reason}`)
    const res = await fetch(`${url}${url.includes('?') ? '&' : '?'}trigger_title=${title}`, { method: 'POST' })
    if (!res.ok) req.payload.logger.error(`Netlify build hook svarede ${res.status}`)
    else req.payload.logger.info(`Netlify build startet (${reason})`)
  } catch (err) {
    req.payload.logger.error({ err, msg: 'Netlify build hook kunne ikke kaldes' })
  }
}

const isPublished = (doc: { _status?: string | null } | undefined) => doc?._status === 'published'

export const buildOnPublish: CollectionAfterChangeHook = async ({ doc, req, collection }) => {
  // En flytning i køen (src/fields/sidetrae.ts) starter selv buildet, når links og undersider er rettet.
  if (req.context?.[`flytningIKoe:${doc.id}`]) return doc
  if (isPublished(doc)) await triggerBuild(req, `${collection.slug} udgivet (${doc.url ?? doc.id})`)
  else await triggerPreview(req, `${collection.slug} kladde gemt (${doc.url ?? doc.id})`)
  return doc
}

export const buildOnDelete: CollectionAfterDeleteHook = async ({ doc, req, collection }) => {
  if (isPublished(doc)) await triggerBuild(req, `${collection.slug} slettet (${doc.url ?? doc.id})`)
  else await triggerPreview(req, `${collection.slug} kladde slettet (${doc.url ?? doc.id})`)
  return doc
}

export const buildOnGlobalPublish: GlobalAfterChangeHook = async ({ doc, req, global }) => {
  if (isPublished(doc)) await triggerBuild(req, `${global.slug} udgivet`)
  else await triggerPreview(req, `${global.slug} kladde gemt`)
  return doc
}

/** Til samlinger uden kladder (fx viderestillinger): byg ved hver ændring. */
export const buildOnChange: CollectionAfterChangeHook = async ({ doc, previousDoc, operation, req, collection }) => {
  // Kun flyttet til en anden mappe: websitet ændres ikke, så der bygges ikke.
  if (operation === 'update' && previousDoc && kunMappeAendret(doc, previousDoc)) return doc
  await triggerBuild(req, `${collection.slug} ændret`)
  return doc
}

export const buildOnDeleteAlways: CollectionAfterDeleteHook = async ({ doc, req, collection }) => {
  await triggerBuild(req, `${collection.slug} slettet`)
  return doc
}

/** Til globaler uden kladder (fx Faste tekster): byg ved hver ændring. */
export const buildOnGlobalChange: GlobalAfterChangeHook = async ({ doc, req, global }) => {
  await triggerBuild(req, `${global.slug} ændret`)
  return doc
}

/** Er kun mappen (feltet folder) og updatedAt ændret? */
export function kunMappeAendret(doc: Record<string, unknown>, previousDoc: Record<string, unknown>): boolean {
  const id = (v: unknown) => (v && typeof v === 'object' ? (v as { id?: unknown }).id : v) ?? null
  if (id(doc.folder) === id(previousDoc.folder)) return false
  const skip = new Set(['folder', 'updatedAt'])
  const keys = new Set([...Object.keys(doc), ...Object.keys(previousDoc)])
  for (const k of keys) if (!skip.has(k) && JSON.stringify(doc[k]) !== JSON.stringify(previousDoc[k])) return false
  return true
}
