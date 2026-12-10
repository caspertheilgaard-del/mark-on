import { ValidationError, type GlobalBeforeChangeHook } from 'payload'
import type { Ctx } from './linksFoelger'

/*
 * Site: ved udgivelse må interne links (der starter med /) kun pege på sider, der findes og er udgivet.
 * Kladder må gerne have links til sider, der ikke er klar endnu. Filer (fx /katalog.pdf) og #-links tjekkes ikke.
 */

const bare = (u: string) => u.replace(/[#?].*$/, '').replace(/\/+$/, '') || '/'

type Hit = { path: string; href: string }

function collect(v: unknown, path: string, out: Hit[]) {
  if (Array.isArray(v)) v.forEach((x, i) => collect(x, path ? `${path}.${i}` : String(i), out))
  else if (v && typeof v === 'object')
    for (const [k, x] of Object.entries(v)) {
      const p = path ? `${path}.${k}` : k
      if (k === 'href' && typeof x === 'string') out.push({ path: p, href: x.trim() })
      else collect(x, p, out)
    }
}

export const tjekInterneLinks: GlobalBeforeChangeHook = async ({ data, originalDoc, req }) => {
  if (data?._status !== 'published' || (req.context as Ctx | undefined)?.linksFoelger) return data
  const hits: Hit[] = []
  // En planlagt udgivelse sender kun _status: resten står i den nyeste kladde (originalDoc).
  collect({ ...(originalDoc ?? {}), ...data }, '', hits)
  const interne = hits.filter((h) => h.href.startsWith('/') && !h.href.startsWith('//') && !/\.[a-z0-9]{2,5}$/i.test(bare(h.href)))
  if (!interne.length) return data
  const { docs } = await req.payload.find({
    collection: 'sider',
    where: { _status: { equals: 'published' } },
    draft: false,
    depth: 0,
    limit: 0,
    pagination: false,
    overrideAccess: true,
    req,
    select: { url: true },
  })
  const udgivet = new Set((docs as { url?: string | null }[]).map((d) => bare(d.url ?? '')))
  const errors = interne
    .filter((h) => !udgivet.has(bare(h.href)))
    .map((h) => ({
      path: h.path,
      message: `Linket ${h.href} peger på en side, der ikke findes eller ikke er udgivet. Vælg en udgivet side, eller gem som kladde, til siden er klar.`,
    }))
  if (errors.length) throw new ValidationError({ global: 'site', errors, req })
  return data
}
