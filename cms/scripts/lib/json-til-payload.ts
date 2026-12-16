/*
 * Omsætning af indhold fra websitets JSON-form til Payload-form (samme regler som scripts/import.ts):
 *   - stier til billeder bliver til dokumenter i Medier (genbrugt efter filnavn, ellers uploadet)
 *   - lister af tekster bliver til { linje }, "type" i sektioner bliver til blockType
 *   - media med "kind" bliver til en hero-medieblok
 * Bruges af opret-nye-sider.ts og anvend-aendringer.ts.
 */
import fs from 'fs'
import path from 'path'
import type { Payload } from 'payload'
import { heroMediaKinds } from '../../src/blocks'

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json }

const IMAGE_RE = /\.(jpe?g|png|webp|gif|avif|svg)$/i
const kindToBlock = Object.fromEntries(Object.entries(heroMediaKinds).map(([block, kind]) => [kind, block]))
const isImagePath = (v: Json): v is string => typeof v === 'string' && IMAGE_RE.test(v) && v.startsWith('.')
const VIDEO_RE = /\.(mp4|webm)$/i
const PUBLIC_DIR = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..', '..', 'public')

/**
 * kunOpslag: billeder slås kun op i Medier efter filnavn og oprettes aldrig; et billede, der ikke findes,
 * bliver til teksten "ny:<filnavn>" (bruges til at sammenligne med det, der står i CMS'et).
 */
export function lavKonverter(payload: Payload, context: Record<string, unknown>, { kunOpslag = false } = {}) {
  const mediaIds = new Map<string, Promise<number | string>>()
  function mediaFor(absPath: string, altHint?: string): Promise<number | string> {
    let pending = mediaIds.get(absPath)
    if (!pending && kunOpslag) {
      const filename = path.basename(absPath)
      pending = payload
        .find({ collection: 'medier', where: { filename: { equals: filename } }, limit: 1, depth: 0, overrideAccess: true })
        .then((r) => r.docs[0]?.id ?? `ny:${filename}`)
      mediaIds.set(absPath, pending)
    }
    if (!pending) {
      if (!fs.existsSync(absPath)) throw new Error(`Billedet findes ikke: ${absPath}`)
      const filename = path.basename(absPath)
      pending = (async () => {
        const found = await payload.find({ collection: 'medier', where: { filename: { equals: filename } }, limit: 1, depth: 0, overrideAccess: true })
        if (found.docs[0]) return found.docs[0].id
        const alt = (altHint && altHint.trim()) || filename.replace(IMAGE_RE, '')
        const doc = await payload.create({ collection: 'medier', data: { alt }, filePath: absPath, context, overrideAccess: true })
        console.log(`  Billede uploadet: ${filename}`)
        return doc.id
      })()
      mediaIds.set(absPath, pending)
    }
    return pending
  }

  // Videoer (fx "/video/julegaver.mp4" i public/) ligger i Filer i CMS'et; genbrugt efter filnavn, ellers uploadet.
  const filIds = new Map<string, Promise<number | string>>()
  function filFor(url: string): Promise<number | string> {
    let pending = filIds.get(url)
    if (!pending) {
      const absPath = path.join(PUBLIC_DIR, url)
      const filename = path.basename(url)
      pending = (async () => {
        const found = await payload.find({ collection: 'filer', where: { filename: { equals: filename } }, limit: 1, depth: 0, overrideAccess: true })
        if (found.docs[0]) return found.docs[0].id
        if (kunOpslag) return `ny:${filename}`
        if (!fs.existsSync(absPath)) throw new Error(`Videoen findes ikke: public${url}`)
        const doc = await payload.create({ collection: 'filer', data: { titel: filename.replace(VIDEO_RE, '') } as never, filePath: absPath, context, overrideAccess: true })
        console.log(`  Fil uploadet: ${filename}`)
        return doc.id
      })()
      filIds.set(url, pending)
    }
    return pending
  }

  async function convert(value: Json, baseDir: string, key = '', altHint?: string): Promise<unknown> {
    if (key === 'video' && typeof value === 'string' && value.startsWith('/') && VIDEO_RE.test(value)) return filFor(value)
    if (Array.isArray(value)) {
      if (value.length && value.every(isImagePath)) {
        return Promise.all(value.map(async (v) => ({ billede: await mediaFor(path.resolve(baseDir, v as string), altHint) })))
      }
      if (value.every((v) => typeof v === 'string')) return value.map((v) => ({ linje: v }))
      return Promise.all(value.map((v) => convert(v, baseDir, key, altHint)))
    }
    if (isImagePath(value)) return mediaFor(path.resolve(baseDir, value), altHint)
    if (value && typeof value === 'object') {
      const obj = value as Record<string, Json>
      const alt = typeof obj.alt === 'string' ? obj.alt : altHint
      const out: Record<string, unknown> = {}
      for (const [k, v] of Object.entries(obj)) {
        if (k === 'type' && typeof v === 'string' && key === 'blocks') out.blockType = v
        else out[k] = await convert(v, baseDir, k, alt)
      }
      if (key === 'media' && typeof obj.kind === 'string') {
        const { kind, ...rest } = out
        return [{ blockType: kindToBlock[kind as string], ...rest }]
      }
      return out
    }
    return value
  }

  return convert
}
