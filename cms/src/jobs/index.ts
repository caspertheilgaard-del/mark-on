import type { JobsConfig, PayloadRequest, TaskConfig } from 'payload'
import { udfoerFlytning, type Plan } from '../fields/sidetrae'
import { harCronHemmelighed } from '../lib/cron'
import { harFuldAdgang } from '../lib/toFaktor'

/*
 * Jobkøen (Payload jobs). Køres af Netlifys planlagte funktion `koer-jobs` hvert 5. minut
 * (cms/netlify/functions/koer-jobs.mts), som kalder /api/drift/koer-jobs med CRON_SECRET.
 *  - schedulePublish: Payloads egne planlagte udgivelser (Sider, Genbrugelige sektioner, Site).
 *  - flytning: links, viderestillinger og undersider, når en side har fået ny URL (src/fields/sidetrae.ts).
 *    Startes også med det samme fra admin ("Seneste flytning"), så redaktøren ikke skal vente på næste kørsel.
 */

const flytning: TaskConfig = {
  slug: 'flytning',
  label: 'Flytning af side (links, viderestillinger, undersider)',
  // Bliver kørslen afbrudt (fx Netlifys tidsgrænse), prøves den igen. Alt i jobbet kan køres flere gange.
  retries: 3,
  inputSchema: [
    { name: 'sideId', type: 'text', required: true },
    { name: 'plan', type: 'json', required: true },
  ],
  handler: async ({ input, req }) => {
    const { sideId, plan } = input as { sideId: string; plan: Plan }
    await udfoerFlytning(req as PayloadRequest, sideId, plan)
    return { output: {} }
  },
}

export const jobs: JobsConfig = {
  tasks: [flytning],
  // /api/payload-jobs/run: Netlifys planlagte funktion (CRON_SECRET) eller en indlogget bruger med fuld adgang.
  access: { run: ({ req }) => harCronHemmelighed(req) || harFuldAdgang(req) },
  deleteJobOnComplete: true,
}
