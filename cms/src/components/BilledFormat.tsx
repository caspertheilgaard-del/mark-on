'use client'
import { useConfig, useField } from '@payloadcms/ui'
import React, { useEffect, useState } from 'react'
import type { Format } from '../fields/billedformater'

/*
 * Advarsel under et billedfelt, når det valgte billede ikke har det format, stedet viser
 * (kortet står i src/fields/billedformater.ts). Kun en advarsel: billedet kan stadig gemmes.
 */

const C = { muted: '#8A6A66', warnBg: '#FBF3E8', warnLine: '#E8D2B5', text: '#6B3A3A' }
const TOLERANCE = 0.06 // 6 % fra det forventede forhold er godt nok

type Medie = { width?: number | null; height?: number | null; mimeType?: string | null; focalX?: number | null; focalY?: number | null }
const cache = new Map<string, Promise<Medie | null>>()

const idAf = (v: unknown): string | number | undefined =>
  v && typeof v === 'object' ? ((v as { id?: string | number }).id ?? undefined) : (v as string | number | undefined) || undefined

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)
function forholdTekst(w: number, h: number) {
  const g = gcd(w, h)
  const [a, b] = [w / g, h / g]
  if (a <= 32 && b <= 32) return `${a}:${b}`
  return `${(w / h).toFixed(2).replace('.', ',')}:1`
}

export const BilledFormat: React.FC<{ path: string; format?: Format }> = ({ path, format }) => {
  const { value } = useField<unknown>({ path })
  const { config } = useConfig()
  const api = `${config.serverURL ?? ''}${config.routes?.api ?? '/api'}`
  const id = idAf(value)
  const [medie, setMedie] = useState<Medie | null>(null)

  useEffect(() => {
    if (!id) return setMedie(null)
    if (value && typeof value === 'object' && 'width' in (value as object)) return setMedie(value as Medie)
    const key = `${api}/medier/${id}`
    if (!cache.has(key)) {
      cache.set(
        key,
        fetch(`${key}?depth=0&select[width]=true&select[height]=true&select[mimeType]=true&select[focalX]=true&select[focalY]=true`, { credentials: 'include' })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null),
      )
    }
    let aktiv = true
    cache.get(key)!.then((m) => aktiv && setMedie(m))
    return () => {
      aktiv = false
    }
  }, [api, id, value])

  if (!format || !medie?.width || !medie?.height || medie.mimeType === 'image/svg+xml') return null
  const { width: w, height: h } = medie
  const beskeder: string[] = []
  if (format.forhold) {
    const [fw, fh] = format.forhold
    const forventet = fw / fh
    const faktisk = w / h
    if (Math.abs(faktisk / forventet - 1) > TOLERANCE) {
      const fokus = (medie.focalX ?? 50) === 50 && (medie.focalY ?? 50) === 50
      beskeder.push(
        `Billedet er ${forholdTekst(w, h)} (${w} × ${h} px), men vises som ${format.hvor}, så det bliver beskåret.` +
          (fokus ? ' Sæt et fokuspunkt på billedet i Medier, hvis det vigtige ikke er i midten.' : ' Fokuspunktet bestemmer udsnittet.'),
      )
    }
  }
  if (format.minBredde && w < format.minBredde) {
    beskeder.push(`Billedet er ${w} px bredt. Til ${format.hvor} bør det være mindst ${format.minBredde} px bredt for at stå skarpt.`)
  }
  if (!beskeder.length) return null
  return (
    <div
      role="note"
      style={{ marginTop: 8, padding: '8px 12px', borderRadius: 8, border: `1px solid ${C.warnLine}`, background: C.warnBg, color: C.text, fontSize: 13, lineHeight: 1.45 }}
    >
      <strong>Tjek formatet:</strong> {beskeder.join(' ')}
    </div>
  )
}
