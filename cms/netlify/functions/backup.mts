/*
 * Netlify Scheduled Function: backup hver nat kl. 02:17 UTC (03:17 eller 04:17 dansk tid). Kalder /api/drift/backup
 * med CRON_SECRET, som gemmer alt indhold i S3-bucketen under backup/AAAA-MM-DD.json, sletter backups ældre end
 * 30 dage og aktivitet ældre end 12 måneder (se cms/README.md).
 */
export default async () => {
  const base = (process.env.PAYLOAD_PUBLIC_SERVER_URL || process.env.URL || '').replace(/\/+$/, '')
  const secret = process.env.CRON_SECRET
  if (!base || !secret) {
    console.log('backup: CRON_SECRET eller adressen mangler, ingen backup.')
    return new Response('Ikke sat op', { status: 200 })
  }
  const res = await fetch(`${base}/api/drift/backup`, { headers: { Authorization: `Bearer ${secret}` } })
  console.log(`backup: ${res.status} ${await res.text()}`)
  return new Response(null, { status: res.ok ? 200 : 500 })
}

export const config = { schedule: '17 2 * * *' }
