'use client'
import { useConfig, useDocumentInfo, useField } from '@payloadcms/ui'
import type { TextareaFieldClientProps } from 'payload'
import React, { useEffect, useRef, useState } from 'react'

/*
 * "Seneste flytning" i højre side. Står der "I gang …", kører komponenten jobkøen for flytninger med det samme
 * (/api/drift/koer-jobs?koe=flytning) og henter resultatet, når jobbet er færdigt. Køen køres også af Netlifys
 * planlagte funktion hvert 5. minut, så flytningen bliver gjort, selv om siden lukkes.
 */

const C = { line: '#EFE5DA', text: '#6B3A3A', muted: '#8A6A66', red: '#9D5656' }
const I_GANG = 'I gang …'

export const FlytteStatus: React.FC<TextareaFieldClientProps> = ({ path, field }) => {
  const { value } = useField<string>({ path })
  const { id } = useDocumentInfo()
  const { config } = useConfig()
  const api = `${config.serverURL}${config.routes.api}`
  const [tekst, setTekst] = useState<string | undefined>(value)
  const startet = useRef(false)

  useEffect(() => setTekst(value), [value])

  useEffect(() => {
    if (!id || !tekst?.includes(I_GANG) || startet.current) return
    // Kun én gang pr. visning (React kører effekter to gange i udvikling, derfor ingen oprydning, der stopper løkken).
    startet.current = true
    const hent = async () => {
      const r = await fetch(`${api}/sider/${id}?draft=true&depth=0&select[flytteLog]=true`, { credentials: 'include' }).catch(() => null)
      const j = r?.ok ? ((await r.json()) as { flytteLog?: string }) : null
      return j?.flytteLog
    }
    ;(async () => {
      await fetch(`${api}/drift/koer-jobs?koe=flytning`, { method: 'POST', credentials: 'include' }).catch(() => null)
      for (let i = 0; i < 40; i++) {
        const nu = await hent()
        if (nu && !nu.includes(I_GANG)) {
          setTekst(nu)
          return
        }
        await new Promise((r) => setTimeout(r, 3000))
      }
    })()
  }, [api, id, tekst])

  if (!tekst) return null
  const label = typeof field?.label === 'string' ? field.label : 'Seneste flytning'
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontWeight: 600, marginBottom: 6, color: C.text }}>{label}</div>
      <div
        style={{ border: `1px solid ${C.line}`, borderRadius: 8, padding: '10px 12px', color: C.text, fontSize: 13, lineHeight: 1.5, whiteSpace: 'pre-wrap' }}
        aria-live="polite"
      >
        {tekst}
      </div>
      {tekst.includes(I_GANG) && <div style={{ color: C.muted, fontSize: 12, marginTop: 6 }}>Opdateres af sig selv, når det er færdigt.</div>}
      {tekst.includes('FEJL') && <div style={{ color: C.red, fontSize: 12, marginTop: 6 }}>Noget kunne ikke rettes. Se linjerne med FEJL.</div>}
    </div>
  )
}
