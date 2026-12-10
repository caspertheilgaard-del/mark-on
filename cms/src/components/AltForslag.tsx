'use client'
import { useConfig, useDocumentInfo, useField, useFormFields } from '@payloadcms/ui'
import React, { useState } from 'react'

/*
 * "Foreslå alt-tekst" under et alt-felt. Henter et forslag fra Claude (POST /api/medier/:id/alt-forslag)
 * og sætter det i feltet. Redaktøren retter og gemmer selv.
 * - kilde "dokument": feltet sidder på selve billedet i Medier.
 * - kilde "soeskende": feltet sidder i et billedfelt i en sektion; billedet er nabofeltet "src".
 * Uden ANTHROPIC_API_KEY: i Medier en kort forklaring, i sektionerne ingenting.
 */

const C = { line: '#EFE5DA', text: '#6B3A3A', muted: '#8A6A66', red: '#9D5656' }

type Props = { path: string; aktiv?: boolean; kilde?: 'dokument' | 'soeskende'; readOnly?: boolean }

const idAf = (v: unknown): string | number | undefined =>
  v && typeof v === 'object' ? ((v as { id?: string | number }).id ?? undefined) : (v as string | number | undefined) || undefined

export const AltForslag: React.FC<Props> = ({ path, aktiv, kilde = 'dokument', readOnly }) => {
  const { config } = useConfig()
  const api = `${config.serverURL ?? ''}${config.routes?.api ?? '/api'}`
  const { id: docId } = useDocumentInfo()
  const srcPath = path.replace(/alt$/, 'src')
  const srcValue = useFormFields(([fields]) => (kilde === 'soeskende' ? fields[srcPath]?.value : undefined))
  const { setValue } = useField<string>({ path })
  const [status, setStatus] = useState<{ type: 'ok' | 'fejl' | 'arbejder'; tekst: string } | null>(null)

  if (readOnly) return null
  if (!aktiv) {
    if (kilde !== 'dokument') return null
    return (
      <p style={{ margin: '6px 0 0', fontSize: 13, color: C.muted }}>
        Forslag til alt-tekst med AI er ikke slået til. Det kræver ANTHROPIC_API_KEY i Netlify (se cms/README.md).
      </p>
    )
  }

  const id = kilde === 'dokument' ? docId : idAf(srcValue)
  if (!id) {
    return kilde === 'dokument' ? (
      <p style={{ margin: '6px 0 0', fontSize: 13, color: C.muted }}>Gem billedet først, så kan Claude foreslå en alt-tekst.</p>
    ) : null
  }

  const hent = async () => {
    setStatus({ type: 'arbejder', tekst: 'Claude kigger på billedet …' })
    try {
      const res = await fetch(`${api}/medier/${id}/alt-forslag`, { method: 'POST', credentials: 'include' })
      const json = (await res.json().catch(() => ({}))) as { forslag?: string; fejl?: string }
      if (!res.ok || !json.forslag) {
        setStatus({ type: 'fejl', tekst: json.fejl || `Forslaget kunne ikke hentes (${res.status}).` })
        return
      }
      setValue(json.forslag)
      setStatus({ type: 'ok', tekst: 'Forslaget er sat ind. Læs det, ret det til, og gem.' })
    } catch {
      setStatus({ type: 'fejl', tekst: 'Kunne ikke få forbindelse til CMS\'et. Prøv igen.' })
    }
  }

  return (
    <div style={{ marginTop: 6, fontSize: 13, color: C.muted, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
      <button
        type="button"
        onClick={hent}
        disabled={status?.type === 'arbejder'}
        style={{
          minHeight: 30, background: 'none', border: `1px solid ${C.line}`, borderRadius: 6, padding: '4px 10px',
          color: C.red, cursor: status?.type === 'arbejder' ? 'wait' : 'pointer', font: 'inherit', fontWeight: 600,
        }}
      >
        Foreslå alt-tekst
      </button>
      {status && (
        <span role={status.type === 'fejl' ? 'alert' : 'status'} style={{ color: status.type === 'fejl' ? C.red : C.muted }}>
          {status.tekst}
        </span>
      )}
    </div>
  )
}
