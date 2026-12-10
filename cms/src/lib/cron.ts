import { timingSafeEqual } from 'node:crypto'
import type { PayloadRequest } from 'payload'

/*
 * Netlifys planlagte funktioner (cms/netlify/functions/) kalder CMS'et med `Authorization: Bearer <CRON_SECRET>`.
 * Uden CRON_SECRET afvises alle kald med hemmelighed (en indlogget admin kan stadig køre køen).
 */
export function harCronHemmelighed(req: Pick<PayloadRequest, 'headers'>): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret || secret.length < 16) return false
  const header = req.headers.get('authorization') ?? ''
  const forventet = Buffer.from(`Bearer ${secret}`)
  const faktisk = Buffer.from(header)
  return faktisk.length === forventet.length && timingSafeEqual(faktisk, forventet)
}
