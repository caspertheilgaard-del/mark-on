'use client'
import React, { useEffect, useState } from 'react'

/** Viser en bjælke øverst, når admin er åbnet på en adresse, hvor gem og udgiv ikke virker. */
export function ForkertAdresseKlient({ adresser, children }: { adresser: string[]; children: React.ReactNode }) {
  const [her, setHer] = useState<string | null>(null)
  useEffect(() => setHer(window.location.origin), [])
  const forkert = Boolean(her && adresser.length && !adresser.includes(her))
  const rigtig = adresser[0]
  return (
    <>
      {forkert && (
        <div
          role="alert"
          style={{ background: '#9D5656', color: '#fff', padding: '12px 24px', fontSize: 15, lineHeight: 1.5, position: 'relative', zIndex: 100 }}
        >
          <strong>Du kan ikke gemme her.</strong> CMS'et er åbnet på {her}, og her afvises gem og udgiv. Brug{' '}
          <a href={`${rigtig}${window.location.pathname}${window.location.search}`} style={{ color: '#fff', textDecoration: 'underline' }}>
            {rigtig}
          </a>
          , og log ind der.
        </div>
      )}
      {children}
    </>
  )
}
