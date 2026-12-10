import { headers } from 'next/headers.js'
import { redirect } from 'next/navigation.js'
import type { Payload } from 'payload'
import React from 'react'
import { kraev2fa, manglerOpsaetning } from '../lib/toFaktor'
import { KraevToFaktorKlient } from './KraevToFaktorKlient'

/*
 * KRAEV_2FA=1: en bruger (Admin eller Redaktør) uden to-trins-login sendes til opsætningen (pluginets side /admin/setup-totp), før
 * noget andet i admin kan bruges. Adgangen til data er spærret i src/lib/toFaktor.ts (kraevForAdmin).
 * Stien kommer fra headeren x-pathname, som src/proxy.ts sætter.
 */
export const KraevToFaktor = async ({ children, payload, user }: { children: React.ReactNode; payload: Payload; user?: unknown }) => {
  const setup = `${payload.config.routes.admin}/setup-totp`
  if (manglerOpsaetning(user as never)) {
    const pathname = (await headers()).get('x-pathname') || '/'
    if (!pathname.replace(/\/+$/, '').endsWith('/setup-totp')) redirect(`${payload.config.serverURL}${setup}?back=${encodeURIComponent(pathname)}`)
  }
  return (
    <KraevToFaktorKlient aktiv={kraev2fa()} setupUrl={setup}>
      {children}
    </KraevToFaktorKlient>
  )
}
