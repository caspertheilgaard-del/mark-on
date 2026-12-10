import Anthropic from '@anthropic-ai/sdk'
import fs from 'fs/promises'
import path from 'path'
import type { Endpoint, PayloadRequest } from 'payload'
import sharp from 'sharp'
import { altForslagAktiv } from './altForslagAktiv'
import { harFuldAdgang } from './toFaktor'

/*
 * Forslag til alt-tekst med Claude: POST /api/medier/:id/alt-forslag (kun for indloggede).
 * Billedet skaleres ned (højst 1024 px, JPG) og sendes til Anthropic Messages API. Svaret er et forslag,
 * som redaktøren retter og gemmer selv; der gemmes intet her.
 *
 * Slået til med ANTHROPIC_API_KEY. Modellen er claude-haiku-5-5, eller ANTHROPIC_MODEL, hvis den er sat.
 */

const STANDARD_MODEL = 'claude-haiku-5-5'
const MAX_TEGN = 125

const SYSTEM = `Du skriver alt-tekster på dansk til billeder på MarkOns website. MarkOn laver firmatøj, firmagaver og merchandise med logo til virksomheder.
Regler for alt-teksten:
- Kort og beskrivende, højst ${MAX_TEGN} tegn, én sætning uden punktum til sidst.
- Begynd aldrig med "Billede af", "Foto af" eller lignende.
- Beskriv det vigtige og det, man kan se: produktet, farver, materialer, logo eller tekst der kan læses, og hvad personer gør.
- Jordnær og præcis. Ingen reklamesprog, ingen vurderinger, ingen emojis. Gæt ikke på navne, mærker eller steder, du ikke kan se.
Svar kun med selve alt-teksten.`

const svar = (status: number, body: Record<string, unknown>) => Response.json(body, { status })

/** Renser modellens svar: ét linjeskift, ingen anførselstegn, ingen "Billede af", højst MAX_TEGN tegn. */
export function rensForslag(tekst: string): string {
  let t = tekst.replace(/\s+/g, ' ').trim()
  t = t.replace(/^["'“”«»]+|["'“”«»]+$/g, '').trim()
  t = t.replace(/^(alt-tekst|alt)\s*:\s*/i, '')
  t = t.replace(/^(et |et nærbillede af |)(billede|foto|fotografi)\s+(af|med|der viser)\s+/i, '')
  t = t.replace(/\.$/, '').trim()
  if (t.length > MAX_TEGN) {
    const kort = t.slice(0, MAX_TEGN + 1)
    const ord = kort.lastIndexOf(' ')
    t = (ord > 60 ? kort.slice(0, ord) : kort.slice(0, MAX_TEGN)).replace(/[,;:\s]+$/, '')
  }
  return t ? t.charAt(0).toLocaleUpperCase('da') + t.slice(1) : t
}

async function hentBillede(req: PayloadRequest, doc: { filename?: string | null; url?: string | null }, staticDir: string): Promise<Buffer> {
  if (doc.filename) {
    const lokal = path.resolve(staticDir, doc.filename)
    try {
      return await fs.readFile(lokal)
    } catch {
      // Ikke lokalt (fx Supabase Storage): hent via Payloads egen adresse.
    }
  }
  if (!doc.url) throw new Error('Billedet har ingen adresse')
  const base = req.payload.config.serverURL || (req.url ? new URL(req.url).origin : 'http://localhost:3000')
  const res = await fetch(new URL(doc.url, base))
  if (!res.ok) throw new Error(`Billedet kunne ikke hentes (${res.status})`)
  return Buffer.from(await res.arrayBuffer())
}

function fejlTekst(err: unknown, model: string): { status: number; fejl: string } {
  if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError)
    return { status: 502, fejl: 'Claude afviste nøglen. Tjek ANTHROPIC_API_KEY i Netlify (markon-cms → Environment variables).' }
  if (err instanceof Anthropic.NotFoundError) return { status: 502, fejl: `Modellen ${model} findes ikke. Tjek ANTHROPIC_MODEL i Netlify, eller slet den for at bruge standarden.` }
  if (err instanceof Anthropic.RateLimitError) return { status: 503, fejl: 'Claude har travlt lige nu. Prøv igen om et øjeblik.' }
  if (err instanceof Anthropic.BadRequestError) return { status: 502, fejl: `Claude kunne ikke bruge billedet: ${err.message}` }
  if (err instanceof Anthropic.APIConnectionError) return { status: 503, fejl: 'Kunne ikke få forbindelse til Claude. Prøv igen om lidt.' }
  if (err instanceof Anthropic.APIError) return { status: 502, fejl: `Claude svarede med en fejl (${err.status ?? 'ukendt'}). Prøv igen om lidt.` }
  return { status: 500, fejl: `Forslaget kunne ikke laves: ${(err as Error)?.message ?? 'ukendt fejl'}` }
}

export const altForslagEndpoint = (staticDir: string): Endpoint => ({
  path: '/:id/alt-forslag',
  method: 'post',
  handler: async (req) => {
    if (!harFuldAdgang(req)) return svar(401, { fejl: 'Log ind for at få et forslag.' })
    if (!altForslagAktiv()) return svar(503, { fejl: 'Forslag til alt-tekst er ikke slået til. Det kræver ANTHROPIC_API_KEY i Netlify.' })
    const id = req.routeParams?.id as string | undefined
    if (!id) return svar(400, { fejl: 'Billedet mangler.' })

    let doc: { filename?: string | null; url?: string | null; mimeType?: string | null }
    try {
      doc = (await req.payload.findByID({ collection: 'medier', id, depth: 0, req, overrideAccess: false })) as typeof doc
    } catch {
      return svar(404, { fejl: 'Billedet findes ikke.' })
    }
    if (!doc.mimeType?.startsWith('image/')) return svar(400, { fejl: 'Der kan kun laves forslag til billeder.' })

    let data: string
    try {
      const original = await hentBillede(req, doc, staticDir)
      const jpg = await sharp(original, { density: 150 })
        .rotate()
        .flatten({ background: '#ffffff' })
        .resize({ width: 1024, height: 1024, fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 80 })
        .toBuffer()
      data = jpg.toString('base64')
    } catch (err) {
      return svar(500, { fejl: `Billedet kunne ikke læses: ${(err as Error).message}` })
    }

    const model = process.env.ANTHROPIC_MODEL?.trim() || STANDARD_MODEL
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY, maxRetries: 1, timeout: 20_000 })
    try {
      const msg = await client.messages.create({
        model,
        max_tokens: 1024,
        // Kort opgave: lav indsats holder svaret hurtigt (kun på standardmodellen, som vi ved understøtter det).
        ...(model === STANDARD_MODEL ? { output_config: { effort: 'low' as const } } : {}),
        system: SYSTEM,
        messages: [
          {
            role: 'user',
            content: [
              { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data } },
              { type: 'text', text: 'Skriv alt-teksten til dette billede.' },
            ],
          },
        ],
      })
      if (msg.stop_reason === 'refusal') return svar(502, { fejl: 'Claude ville ikke beskrive billedet. Skriv alt-teksten selv.' })
      const tekst = msg.content.map((b) => (b.type === 'text' ? b.text : '')).join(' ')
      const forslag = rensForslag(tekst)
      if (!forslag) return svar(502, { fejl: 'Claude gav intet forslag. Prøv igen, eller skriv alt-teksten selv.' })
      return svar(200, { forslag, model })
    } catch (err) {
      const { status, fejl } = fejlTekst(err, model)
      req.payload.logger.warn(`Alt-forslag fejlede: ${(err as Error)?.message}`)
      return svar(status, { fejl })
    }
  },
})
