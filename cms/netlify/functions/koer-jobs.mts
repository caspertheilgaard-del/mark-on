/*
 * Netlify Scheduled Function (cms/netlify/functions/): kører CMS'ets jobkø hvert 5. minut, dvs. planlagte
 * udgivelser og flytninger af sider. Kalder /api/drift/koer-jobs med CRON_SECRET (se cms/README.md).
 * Planlagte funktioner kører kun på det udgivne deploy (ikke i deploy previews).
 */
export default async () => {
  const base = (process.env.PAYLOAD_PUBLIC_SERVER_URL || process.env.URL || '').replace(/\/+$/, '')
  const secret = process.env.CRON_SECRET
  if (!base || !secret) {
    console.log('koer-jobs: CRON_SECRET eller adressen mangler, intet kørt.')
    return new Response('Ikke sat op', { status: 200 })
  }
  const res = await fetch(`${base}/api/drift/koer-jobs`, { headers: { Authorization: `Bearer ${secret}` } })
  console.log(`koer-jobs: ${res.status} ${await res.text()}`)
  return new Response(null, { status: res.ok ? 200 : 500 })
}

export const config = { schedule: '*/5 * * * *' }
