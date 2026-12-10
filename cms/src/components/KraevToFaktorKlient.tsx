'use client'
import { useAuth } from '@payloadcms/ui'
import { usePathname, useRouter } from 'next/navigation.js'
import React, { useEffect } from 'react'

/** Samme som KraevToFaktor, men når man navigerer i admin uden at hente siden igen (fx lige efter login). */
export function KraevToFaktorKlient({ aktiv, setupUrl, children }: { aktiv: boolean; setupUrl: string; children: React.ReactNode }) {
  const { user } = useAuth<{ rolle?: string; hasTotp?: boolean; _strategy?: string }>()
  const router = useRouter()
  const pathname = usePathname()
  useEffect(() => {
    if (!aktiv || !user || user.rolle === 'preview' || user.hasTotp || user._strategy === 'api-key') return
    if (!pathname.replace(/\/+$/, '').endsWith('/setup-totp')) router.push(`${setupUrl}?back=${encodeURIComponent(pathname)}`)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, pathname])
  return <>{children}</>
}
