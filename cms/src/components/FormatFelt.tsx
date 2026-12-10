'use client'
import { useField } from '@payloadcms/ui'
import type { TextareaFieldClientProps, TextFieldClientProps } from 'payload'
import React, { useRef, useState } from 'react'
import { FeltMedEkstra } from './FeltMedEkstra'
import { SideListe } from './LinkVaelger'

/*
 * Tekstfelt med knapperne Fed, Kursiv og Link. De sætter markeringen om det valgte:
 *   **fed**, *kursiv*, [tekst](/side/)
 * Websitet viser den som fed, kursiv og link (src/lib/rich.ts i Astro). Bruges kun på felter,
 * hvor websitet formaterer teksten (se formateret() i src/fields/links.ts).
 */

const C = { line: '#EFE5DA', text: '#6B3A3A', muted: '#8A6A66', red: '#9D5656' }

type Props = (TextFieldClientProps | TextareaFieldClientProps) & { field: { type?: string } }

export const FormatFelt: React.FC<Props> = (props) => {
  const { path, readOnly } = props
  const { value, setValue } = useField<string>({ path })
  const wrap = useRef<HTMLDivElement>(null)
  const [linkFor, setLinkFor] = useState<{ start: number; end: number } | null>(null)
  const [adresse, setAdresse] = useState('')
  const [liste, setListe] = useState(false)

  // Selve feltet (har name = feltets sti), ikke adressefeltet i link-boksen.
  const el = () => wrap.current?.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${CSS.escape(path)}"]`)

  /** Sætter `før` og `efter` om det valgte (eller `tom`, hvis intet er valgt) og vælger teksten igen. */
  const omkrans = (foer: string, efter: string, tom: string, range?: { start: number; end: number }) => {
    const input = el()
    const v = typeof value === 'string' ? value : ''
    const start = range?.start ?? input?.selectionStart ?? v.length
    const end = range?.end ?? input?.selectionEnd ?? v.length
    const valgt = v.slice(start, end) || tom
    setValue(v.slice(0, start) + foer + valgt + efter + v.slice(end))
    requestAnimationFrame(() => {
      const i = el()
      if (!i) return
      i.focus()
      i.setSelectionRange(start + foer.length, start + foer.length + valgt.length)
    })
  }

  const startLink = () => {
    const input = el()
    const v = typeof value === 'string' ? value : ''
    setLinkFor({ start: input?.selectionStart ?? v.length, end: input?.selectionEnd ?? v.length })
    setAdresse('')
    setListe(false)
  }

  const indsaetLink = (url: string) => {
    const u = url.trim()
    if (!linkFor || !u) return
    omkrans('[', `](${u})`, 'linktekst', linkFor)
    setLinkFor(null)
    setListe(false)
  }

  const knap: React.CSSProperties = {
    minWidth: 36, minHeight: 30, padding: '2px 10px', border: `1px solid ${C.line}`, borderRadius: 6, background: '#fff',
    color: C.text, cursor: 'pointer', font: 'inherit', fontSize: 13,
  }

  const toolbar = readOnly ? null : (
    <div style={{ marginBottom: 6 }}>
      <div role="toolbar" aria-label="Formatering" style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <button type="button" style={{ ...knap, fontWeight: 700 }} onMouseDown={(e) => e.preventDefault()} onClick={() => omkrans('**', '**', 'fed tekst')} title="Fed: **tekst**">
          Fed
        </button>
        <button type="button" style={{ ...knap, fontStyle: 'italic' }} onMouseDown={(e) => e.preventDefault()} onClick={() => omkrans('*', '*', 'kursiv tekst')} title="Kursiv: *tekst*">
          Kursiv
        </button>
        <button type="button" style={{ ...knap, color: C.red, textDecoration: 'underline' }} onMouseDown={(e) => e.preventDefault()} onClick={startLink} title="Link: [tekst](/side/)">
          Link
        </button>
        <span style={{ fontSize: 12, color: C.muted }}>Markér teksten, og tryk på en knap.</span>
      </div>
      {linkFor && (
        <div style={{ border: `1px solid ${C.line}`, borderRadius: 8, padding: 8, marginTop: 6, maxWidth: 560, fontSize: 13 }}>
          <label style={{ display: 'block', color: C.text, marginBottom: 4 }} htmlFor={`${path}-adresse`}>
            Adresse (fx /kontakt/ eller https://…)
          </label>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <input
              id={`${path}-adresse`}
              autoFocus
              value={adresse}
              onChange={(e) => setAdresse(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  indsaetLink(adresse)
                }
                if (e.key === 'Escape') setLinkFor(null)
              }}
              style={{ flex: '1 1 220px', padding: '6px 8px', border: `1px solid ${C.line}`, borderRadius: 6, font: 'inherit' }}
            />
            <button type="button" style={knap} onClick={() => indsaetLink(adresse)}>
              Indsæt
            </button>
            <button type="button" style={knap} onClick={() => setListe((l) => !l)} aria-expanded={liste}>
              Vælg side
            </button>
            <button type="button" style={knap} onClick={() => setLinkFor(null)}>
              Annullér
            </button>
          </div>
          {liste && <SideListe onVaelg={indsaetLink} onLuk={() => setListe(false)} />}
        </div>
      )}
    </div>
  )
  // Knapperne står mellem feltets navn og selve feltet.
  return (
    <FeltMedEkstra {...props} className="format-felt" wrapRef={wrap} before={toolbar} />
  )
}
