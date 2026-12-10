'use client'
import { useConfig, useField } from '@payloadcms/ui'
import type { TextFieldClientProps } from 'payload'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { FeltMedEkstra } from './FeltMedEkstra'

/*
 * Linkfelt: et almindeligt tekstfelt med "Vælg side" under. Listen kan søges i (titel eller adresse),
 * og et klik indsætter sidens URL. Man kan stadig skrive en ekstern adresse, tel:, mailto: eller #.
 * Dataformen er uændret (en tekst).
 */

const C = { line: '#EFE5DA', text: '#6B3A3A', muted: '#8A6A66', red: '#9D5656', card: '#FFFFFF', bg: '#F7F1EA' }

export type SideValg = { id: number | string; titel?: string | null; url?: string | null; _status?: string | null }

let cache: Promise<SideValg[]> | null = null

/** Alle sider (også kladder), hentet én gang pr. visning af admin. */
export function hentSider(api: string): Promise<SideValg[]> {
  if (!cache) {
    const qs = 'limit=0&depth=0&draft=true&sort=url&select[titel]=true&select[url]=true&select[_status]=true'
    cache = fetch(`${api}/sider?${qs}`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : { docs: [] }))
      .then((j: { docs?: SideValg[] }) => j.docs ?? [])
      .catch(() => [])
    // Nye sider kommer med, næste gang listen åbnes efter et minut.
    setTimeout(() => (cache = null), 60_000)
  }
  return cache
}

const norm = (s: string) => s.toLocaleLowerCase('da').normalize('NFKD').replace(/[̀-ͯ]/g, '')
const bare = (u: string) => u.replace(/[#?].*$/, '').replace(/\/+$/, '') || '/'

export function SideListe({ onVaelg, onLuk }: { onVaelg: (url: string) => void; onLuk: () => void }) {
  const { config } = useConfig()
  const api = `${config.serverURL ?? ''}${config.routes?.api ?? '/api'}`
  const [sider, setSider] = useState<SideValg[] | null>(null)
  const [q, setQ] = useState('')
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    hentSider(api).then(setSider)
    input.current?.focus()
  }, [api])
  const vist = useMemo(() => {
    const n = norm(q.trim())
    return (sider ?? []).filter((s) => !n || norm(`${s.titel ?? ''} ${s.url ?? ''}`).includes(n)).slice(0, 60)
  }, [sider, q])
  return (
    <div
      style={{ marginTop: 6, border: `1px solid ${C.line}`, borderRadius: 8, background: C.card, padding: 8, maxWidth: 560 }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          onLuk()
        }
      }}
    >
      <input
        ref={input}
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Søg efter side (titel eller adresse)"
        aria-label="Søg efter side"
        style={{ width: '100%', padding: '8px 10px', border: `1px solid ${C.line}`, borderRadius: 6, font: 'inherit' }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && vist[0]?.url) {
            e.preventDefault()
            onVaelg(vist[0].url)
          }
        }}
      />
      <ul role="listbox" aria-label="Sider" style={{ listStyle: 'none', margin: '6px 0 0', padding: 0, maxHeight: 260, overflowY: 'auto' }}>
        {sider === null && <li style={{ padding: 8, color: C.muted }}>Henter sider …</li>}
        {sider !== null && !vist.length && <li style={{ padding: 8, color: C.muted }}>Ingen sider passer.</li>}
        {vist.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              role="option"
              aria-selected={false}
              onClick={() => s.url && onVaelg(s.url)}
              style={{
                display: 'flex', justifyContent: 'space-between', gap: 12, width: '100%', textAlign: 'left', padding: '8px 10px',
                minHeight: 36, background: 'none', border: 0, borderRadius: 6, cursor: 'pointer', color: C.text, font: 'inherit',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = C.bg)}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
            >
              <span>
                {s.titel || '(uden titel)'}
                {s._status !== 'published' && <span style={{ color: C.muted }}> · kladde</span>}
              </span>
              <code style={{ color: C.muted }}>{s.url}</code>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export type FilValg = { id: number | string; titel?: string | null; filename?: string | null; mimeType?: string | null }
let filCache: Promise<FilValg[]> | null = null

/** Filerne (PDF og video) fra samlingen Filer, hentet én gang pr. minut. */
function hentFiler(api: string): Promise<FilValg[]> {
  if (!filCache) {
    const qs = 'limit=0&depth=0&sort=titel&select[titel]=true&select[filename]=true&select[mimeType]=true'
    filCache = fetch(`${api}/filer?${qs}`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : { docs: [] }))
      .then((j: { docs?: FilValg[] }) => j.docs ?? [])
      .catch(() => [])
    setTimeout(() => (filCache = null), 60_000)
  }
  return filCache
}

/** Adressen på websitet: Astro kopierer filerne til /filer/<filnavn> ved build. */
export const filUrl = (filename: string) => `/filer/${encodeURIComponent(filename)}`

function FilListe({ onVaelg, onLuk }: { onVaelg: (url: string) => void; onLuk: () => void }) {
  const { config } = useConfig()
  const api = `${config.serverURL ?? ''}${config.routes?.api ?? '/api'}`
  const [filer, setFiler] = useState<FilValg[] | null>(null)
  const [q, setQ] = useState('')
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    hentFiler(api).then(setFiler)
    input.current?.focus()
  }, [api])
  const vist = useMemo(() => {
    const n = norm(q.trim())
    return (filer ?? []).filter((f) => f.filename && (!n || norm(`${f.titel ?? ''} ${f.filename}`).includes(n))).slice(0, 60)
  }, [filer, q])
  return (
    <div
      style={{ marginTop: 6, border: `1px solid ${C.line}`, borderRadius: 8, background: C.card, padding: 8, maxWidth: 560 }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          onLuk()
        }
      }}
    >
      <input
        ref={input}
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Søg efter fil (titel eller filnavn)"
        aria-label="Søg efter fil"
        style={{ width: '100%', padding: '8px 10px', border: `1px solid ${C.line}`, borderRadius: 6, font: 'inherit' }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && vist[0]?.filename) {
            e.preventDefault()
            onVaelg(filUrl(vist[0].filename))
          }
        }}
      />
      <ul role="listbox" aria-label="Filer" style={{ listStyle: 'none', margin: '6px 0 0', padding: 0, maxHeight: 260, overflowY: 'auto' }}>
        {filer === null && <li style={{ padding: 8, color: C.muted }}>Henter filer …</li>}
        {filer !== null && !vist.length && (
          <li style={{ padding: 8, color: C.muted }}>{filer.length ? 'Ingen filer passer.' : 'Der er ingen filer endnu. Upload kataloger og videoer under Filer.'}</li>
        )}
        {vist.map((f) => (
          <li key={f.id}>
            <button
              type="button"
              role="option"
              aria-selected={false}
              onClick={() => f.filename && onVaelg(filUrl(f.filename))}
              style={{
                display: 'flex', justifyContent: 'space-between', gap: 12, width: '100%', textAlign: 'left', padding: '8px 10px',
                minHeight: 36, background: 'none', border: 0, borderRadius: 6, cursor: 'pointer', color: C.text, font: 'inherit',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = C.bg)}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
            >
              <span>
                {f.titel || f.filename}
                <span style={{ color: C.muted }}> · {f.mimeType === 'application/pdf' ? 'PDF' : 'video'}</span>
              </span>
              <code style={{ color: C.muted }}>{f.filename}</code>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const LinkVaelger: React.FC<TextFieldClientProps> = (props) => {
  const { path, readOnly } = props
  const { value, setValue } = useField<string>({ path })
  const { config } = useConfig()
  const api = `${config.serverURL ?? ''}${config.routes?.api ?? '/api'}`
  const [aaben, setAaben] = useState<false | 'side' | 'fil'>(false)
  const [sider, setSider] = useState<SideValg[] | null>(null)
  const [filer, setFiler] = useState<FilValg[] | null>(null)
  useEffect(() => {
    hentSider(api).then(setSider)
  }, [api])

  const v = typeof value === 'string' ? value.trim() : ''
  const intern = v.startsWith('/') && !v.startsWith('//')
  const side = intern && sider ? sider.find((s) => s.url && bare(s.url) === bare(v)) : undefined
  const fil = /\.[a-z0-9]{2,5}$/i.test(bare(v))
  const cmsFil = v.startsWith('/filer/')
  useEffect(() => {
    if (cmsFil) hentFiler(api).then(setFiler)
  }, [api, cmsFil])
  const valgtFil = cmsFil && filer ? filer.find((f) => f.filename && filUrl(f.filename) === bare(v)) : undefined

  const controls = readOnly ? null : (
    <div style={{ marginTop: 6, fontSize: 13, color: C.muted }}>
      <button
        type="button"
        onClick={() => setAaben((a) => (a === 'side' ? false : 'side'))}
        aria-expanded={aaben === 'side'}
        style={{ minHeight: 30, background: 'none', border: `1px solid ${C.line}`, borderRadius: 6, padding: '4px 10px', color: C.red, cursor: 'pointer', font: 'inherit', fontWeight: 600 }}
      >
        {aaben === 'side' ? 'Luk listen' : 'Vælg side'}
      </button>
      <button
        type="button"
        onClick={() => setAaben((a) => (a === 'fil' ? false : 'fil'))}
        aria-expanded={aaben === 'fil'}
        style={{ marginLeft: 6, minHeight: 30, background: 'none', border: `1px solid ${C.line}`, borderRadius: 6, padding: '4px 10px', color: C.red, cursor: 'pointer', font: 'inherit', fontWeight: 600 }}
      >
        {aaben === 'fil' ? 'Luk listen' : 'Vælg fil'}
      </button>
      {cmsFil && filer && (
        <span style={{ marginLeft: 10 }}>
          {valgtFil ? (
            <>
              Fil: <strong style={{ color: C.text }}>{valgtFil.titel || valgtFil.filename}</strong> (kommer på websitet ved næste build)
            </>
          ) : (
            <span style={{ color: C.red }}>Ingen fil under Filer hedder {v}.</span>
          )}
        </span>
      )}
      {intern && !cmsFil && sider && (
        <span style={{ marginLeft: 10 }}>
          {side ? (
            <>
              Side: <strong style={{ color: C.text }}>{side.titel}</strong>
              {side._status !== 'published' && ' (kladde, ikke på websitet endnu)'}
            </>
          ) : fil ? null : (
            <span style={{ color: C.red }}>Ingen side har adressen {v}.</span>
          )}
        </span>
      )}
      {aaben === 'fil' && (
        <FilListe
          onVaelg={(url) => {
            setValue(url)
            setAaben(false)
          }}
          onLuk={() => setAaben(false)}
        />
      )}
      {aaben === 'side' && (
        <SideListe
          onVaelg={(url) => {
            setValue(url)
            setAaben(false)
          }}
          onLuk={() => setAaben(false)}
        />
      )}
    </div>
  )

  // Knappen og listen står lige under feltet (før beskrivelsen).
  return (
    <FeltMedEkstra {...props} className="link-vaelger" after={controls} />
  )
}
