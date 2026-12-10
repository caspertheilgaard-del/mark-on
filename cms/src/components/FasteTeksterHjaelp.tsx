import type { Payload } from 'payload'
import React from 'react'

/*
 * Kort hjælp i højre side af en side: de faste tekster, man kan skrive som {navn}.
 * Server-komponent: læser globalen "Faste tekster" direkte.
 */

const C = { line: '#EFE5DA', text: '#6B3A3A', muted: '#8A6A66' }

export const FasteTeksterHjaelp = async ({ payload }: { payload: Payload }) => {
  let rows: { navn?: string | null; vaerdi?: string | null }[] = []
  try {
    const g = (await payload.findGlobal({ slug: 'faste-tekster' as never, depth: 0, overrideAccess: true })) as { tekster?: typeof rows | null }
    rows = g.tekster ?? []
  } catch {
    rows = []
  }
  return (
    <div style={{ border: `1px solid ${C.line}`, borderRadius: 8, padding: '12px 14px', marginBottom: 24, color: C.text, fontSize: 13, lineHeight: 1.5 }}>
      <strong style={{ display: 'block', marginBottom: 4 }}>Faste tekster</strong>
      {rows.length ? (
        <>
          <span style={{ color: C.muted }}>Skriv navnet i krøllede parenteser i en tekst, så sættes værdien ind på websitet:</span>
          <ul style={{ margin: '6px 0 0', padding: 0, listStyle: 'none' }}>
            {rows.map((r) => (
              <li key={r.navn ?? ''}>
                <code>{`{${r.navn}}`}</code> <span style={{ color: C.muted }}>= {r.vaerdi}</span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <span style={{ color: C.muted }}>Ingen endnu. Opret dem under Indhold → Faste tekster.</span>
      )}
    </div>
  )
}
