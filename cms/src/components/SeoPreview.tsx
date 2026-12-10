'use client'
import { useConfig, useFormFields } from '@payloadcms/ui'
import React, { useEffect, useState } from 'react'
import { blockNames } from '../blocks'
import { describeH1s, findH1s, type BlockLike } from '../fields/overskrifter'

/*
 * Forhåndsvisning af siden i Googles resultater og et lille SEO-tjek.
 * Opdateres, mens man skriver. Advarslerne er råd, ikke fejl: siden kan stadig gemmes og udgives
 * (undtagen H1, som også tjekkes ved udgivelse).
 */

const C = { bg: '#F7F1EA', card: '#FFFFFF', line: '#EFE5DA', red: '#9D5656', text: '#6B3A3A', muted: '#8A6A66' }
const TITLE_MAX = 60
const DESC_MIN = 70
const DESC_MAX = 160
const FALLBACK_URL = 'https://markon-dk.netlify.app'

const plain = (s: unknown) => (typeof s === 'string' ? s.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim() : '')
const cut = (s: string, max: number) => (s.length > max ? `${s.slice(0, max - 1).trimEnd()} …` : s)

type Fields = Record<string, { value?: unknown; rows?: { blockType?: string }[] } | undefined>

function blocksFrom(fields: Fields): BlockLike[] {
  const rows = fields.blocks?.rows
  const count = rows?.length ?? (typeof fields.blocks?.value === 'number' ? (fields.blocks.value as number) : 0)
  const get = (i: number, k: string) => fields[`blocks.${i}.${k}`]?.value as string | null | undefined
  return Array.from({ length: count }, (_, i) => ({
    blockType: rows?.[i]?.blockType ?? get(i, 'blockType'),
    headingLevel: get(i, 'headingLevel'),
    subheadingLevel: get(i, 'subheadingLevel'),
    heading: get(i, 'heading'),
    kicker: get(i, 'kicker'),
  }))
}

export const SeoPreview: React.FC = () => {
  const fields = useFormFields(([f]) => f) as Fields
  const { config } = useConfig()
  const [siteUrl, setSiteUrl] = useState(FALLBACK_URL)

  // Websitets adresse fra Site → SEO (kun til visningen).
  useEffect(() => {
    let alive = true
    fetch(`${config.serverURL ?? ''}${config.routes?.api ?? '/api'}/globals/site?depth=0`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((site) => {
        const u = site?.seo?.siteUrl
        if (alive && typeof u === 'string' && u.trim()) setSiteUrl(u.trim().replace(/\/+$/, ''))
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [config.serverURL, config.routes?.api])

  const title = plain(fields['seo.title']?.value)
  const description = plain(fields['seo.description']?.value)
  const path = typeof fields.url?.value === 'string' ? (fields.url.value as string) : '/'
  const hasOgImage = Boolean(fields['seo.ogImage']?.value)
  const hidden = Boolean(fields['seo.noindex']?.value) || Boolean(fields.kampagne?.value)
  const blocks = blocksFrom(fields)
  const h1s = findH1s(blocks)
  // En genbrugelig sektion kan have sidens H1; den tjekkes først ved udgivelse.
  const reusable = blocks.some((b) => b.blockType === 'genbrugelig')

  const host = siteUrl.replace(/^https?:\/\//, '')
  const crumbs = path.split('/').filter(Boolean)

  const warnings: string[] = []
  if (!title) warnings.push('Titlen mangler.')
  else if (title.length > TITLE_MAX) warnings.push(`Titlen er ${title.length} tegn. Google viser ca. ${TITLE_MAX}, så resten bliver skåret af.`)
  if (!description) warnings.push('Beskrivelsen mangler. Så vælger Google selv en tekst fra siden.')
  else if (description.length < DESC_MIN) warnings.push(`Beskrivelsen er kun ${description.length} tegn. Skriv gerne ${DESC_MIN}-${DESC_MAX} tegn.`)
  else if (description.length > DESC_MAX) warnings.push(`Beskrivelsen er ${description.length} tegn. Google viser ca. ${DESC_MAX}.`)
  if (!hasOgImage) warnings.push('Intet delingsbillede. Ved deling bruges toppens billede eller standardbilledet fra Site → SEO.')
  if (h1s.length === 0 && !reusable) warnings.push('Siden har ingen H1 (hovedoverskrift). Vælg H1 under "Visning" på én sektion.')
  if (h1s.length > 1) warnings.push(`Siden har ${h1s.length} H1'ere: ${describeH1s(h1s, blockNames)}. Der må kun være én.`)

  return (
    <div style={{ background: C.bg, border: `1px solid ${C.line}`, borderRadius: 24, padding: 24, marginBottom: 24, color: C.text }}>
      <p style={{ margin: '0 0 12px', fontWeight: 700, fontSize: 14 }}>Sådan kan siden se ud i Google</p>
      <div
        style={{ background: C.card, borderRadius: 16, padding: '16px 20px', fontFamily: 'Arial, sans-serif', maxWidth: 640 }}
        aria-label="Forhåndsvisning af Google-resultat"
        role="group"
      >
        <div style={{ fontSize: 14, color: C.text, overflowWrap: 'anywhere' }}>
          {host}
          {crumbs.map((c) => ` › ${c}`).join('')}
        </div>
        <div style={{ fontSize: 20, lineHeight: 1.3, color: C.red, margin: '4px 0', overflowWrap: 'anywhere' }}>
          {title ? cut(title, TITLE_MAX + 2) : <em style={{ color: C.muted }}>Titlen mangler</em>}
        </div>
        <div style={{ fontSize: 14, lineHeight: 1.58, color: C.text, overflowWrap: 'anywhere' }}>
          {description ? cut(description, DESC_MAX + 2) : <em style={{ color: C.muted }}>Beskrivelsen mangler</em>}
        </div>
      </div>
      <p style={{ margin: '8px 0 0', fontSize: 13, color: C.muted }}>
        Titel {title.length} tegn (højst ca. {TITLE_MAX}) · Beskrivelse {description.length} tegn ({DESC_MIN}-{DESC_MAX})
      </p>
      <div aria-live="polite">
        {hidden && (
          <p style={{ margin: '12px 0 0', fontSize: 14, fontWeight: 700 }}>
            Siden er skjult for søgemaskiner (noindex eller kampagneside) og kommer ikke i Google.
          </p>
        )}
        {warnings.length > 0 ? (
          <ul style={{ margin: '12px 0 0', paddingLeft: 20, fontSize: 14, lineHeight: 1.5 }}>
            {warnings.map((w) => (
              <li key={w} style={{ color: C.red }}>
                {w}
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ margin: '12px 0 0', fontSize: 14 }}>SEO-tjek: alt ser fint ud.</p>
        )}
      </div>
    </div>
  )
}
