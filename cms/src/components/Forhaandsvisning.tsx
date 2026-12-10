'use client'
import { useConfig, useDocumentInfo } from '@payloadcms/ui'
import React, { useCallback, useEffect, useRef, useState } from 'react'

/*
 * "Forhåndsvisning" i højre side på en side: link til siden på preview-sitet (med alle kladder), "Kopiér link" og
 * om preview er bygget efter sidens seneste ændring. Henter /api/preview/status (src/lib/preview.ts), hvert
 * 15. sekund, mens preview bygges. Det starter også et build, der har ventet på minuttet.
 */

const C = { line: '#EFE5DA', text: '#6B3A3A', muted: '#8A6A66', red: '#9D5656', bg: '#FFFFFF', green: '#4F6B4A' }

type Svar = {
  opsat: boolean
  hook?: boolean
  link?: string
  tilstand?: 'opdateret' | 'bygges' | 'ukendt' | 'ikke-bygget'
  bygget?: string | null
  sidstKaldt?: string | null
}

const kl = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleString('da-DK', { timeZone: 'Europe/Copenhagen', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : ''

function statusTekst(s: Svar): { tekst: string; farve: string } {
  switch (s.tilstand) {
    case 'opdateret':
      return { tekst: `Preview er opdateret (bygget ${kl(s.bygget)}).`, farve: C.green }
    case 'bygges':
      return { tekst: 'Preview bygges … (ca. 1-2 min)', farve: C.text }
    case 'ukendt':
      return {
        tekst: `Preview blev startet ${kl(s.sidstKaldt)} og er sikkert opdateret. Byggetidspunktet kan ikke ses (fx fordi preview-sitet har adgangskode).`,
        farve: C.text,
      }
    default:
      return s.hook
        ? { tekst: 'Preview er ikke bygget siden sidens seneste ændring. Tryk "Gem kladde" for at bygge det.', farve: C.red }
        : { tekst: 'Preview bygges ikke af sig selv: NETLIFY_PREVIEW_HOOK_URL mangler på markon-cms (se cms/README.md).', farve: C.red }
  }
}

export const Forhaandsvisning: React.FC = () => {
  const { id, savedDocumentData } = useDocumentInfo()
  const { config } = useConfig()
  const api = `${config.serverURL}${config.routes.api}`
  const [svar, setSvar] = useState<Svar | null>(null)
  const [kopieret, setKopieret] = useState(false)
  const start = useRef(Date.now())
  const gemt = (savedDocumentData as { updatedAt?: string } | undefined)?.updatedAt

  const hent = useCallback(async () => {
    const r = await fetch(`${api}/preview/status${id ? `?side=${encodeURIComponent(String(id))}` : ''}`, { credentials: 'include' }).catch(() => null)
    if (r?.ok) setSvar((await r.json()) as Svar)
  }, [api, id])

  // Hent igen, når siden er gemt (ny updatedAt).
  useEffect(() => {
    start.current = Date.now()
    void hent()
  }, [hent, gemt])

  // Mens preview bygges: spørg hvert 15. sekund, højst i 15 minutter.
  useEffect(() => {
    if (svar?.tilstand !== 'bygges') return
    const t = setInterval(() => {
      if (Date.now() - start.current > 15 * 60_000) return clearInterval(t)
      void hent()
    }, 15_000)
    return () => clearInterval(t)
  }, [svar?.tilstand, hent])

  const kopier = async () => {
    if (!svar?.link) return
    try {
      await navigator.clipboard.writeText(svar.link)
    } catch {
      // Ældre browsere / uden tilladelse: markér teksten, så den kan kopieres med Ctrl+C.
      const el = document.getElementById('forhaandsvisning-link') as HTMLInputElement | null
      el?.select()
      return
    }
    setKopieret(true)
    setTimeout(() => setKopieret(false), 2000)
  }

  const boks: React.CSSProperties = { border: `1px solid ${C.line}`, borderRadius: 8, padding: '12px', background: C.bg, color: C.text, fontSize: 13, lineHeight: 1.5 }
  const knap: React.CSSProperties = {
    minHeight: 36, padding: '6px 12px', borderRadius: 6, border: `1px solid ${C.line}`, background: C.bg, color: C.text, cursor: 'pointer', fontSize: 13, fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center',
  }

  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontWeight: 600, marginBottom: 6, color: C.text }}>Forhåndsvisning</div>
      {!svar ? (
        <div style={{ ...boks, color: C.muted }}>Henter …</div>
      ) : !svar.opsat ? (
        <div style={{ ...boks, color: C.muted }}>
          Preview er ikke sat op endnu. Når preview-sitet findes (PREVIEW_SITE_URL og NETLIFY_PREVIEW_HOOK_URL på markon-cms, se cms/README.md), kan du se dine kladder her og sende et link til andre.
        </div>
      ) : !id ? (
        <div style={{ ...boks, color: C.muted }}>Tryk &quot;Gem kladde&quot; først. Så kommer siden med i preview.</div>
      ) : (
        <div style={boks}>
          <input
            id="forhaandsvisning-link"
            readOnly
            value={svar.link}
            onFocus={(e) => e.currentTarget.select()}
            aria-label="Link til siden på preview-sitet"
            style={{ width: '100%', border: `1px solid ${C.line}`, borderRadius: 6, padding: '6px 8px', fontSize: 12, color: C.text, marginBottom: 8, boxSizing: 'border-box' }}
          />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
            <a href={svar.link} target="_blank" rel="noopener noreferrer" style={knap}>
              Åbn
            </a>
            <button type="button" onClick={kopier} style={knap} aria-live="polite">
              {kopieret ? 'Kopieret' : 'Kopiér link'}
            </button>
          </div>
          <div role="status" style={{ color: statusTekst(svar).farve }}>
            {statusTekst(svar).tekst}
          </div>
          <div style={{ color: C.muted, fontSize: 12, marginTop: 6 }}>
            Preview viser hele websitet med alle kladder. Linket kan sendes til andre, fx kunden. Det offentlige website viser kun det, der er udgivet.
          </div>
        </div>
      )}
    </div>
  )
}
