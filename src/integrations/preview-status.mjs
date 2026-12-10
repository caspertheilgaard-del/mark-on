import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDraftBuild } from '../lib/payload-api.mjs';

/*
 * Kun i preview-buildet (PAYLOAD_DRAFTS=true): skriver dist/preview-status.json med tidspunktet, hvor buildet
 * begyndte at hente indhold fra Payload. CMS'ets boks "Forhåndsvisning" sammenligner det med sidens seneste
 * ændring og viser "Preview er opdateret" eller "Preview bygges …". Filen indeholder kun tidspunktet.
 */
export default function previewStatus() {
  let start = new Date();
  return {
    name: 'markon-preview-status',
    hooks: {
      // Før indholdet hentes (content sync), så en ændring lige efter aldrig ser ud til at være med.
      'astro:config:done': () => { start = new Date(); },
      'astro:build:done': ({ dir, logger }) => {
        if (!isDraftBuild()) return;
        fs.writeFileSync(path.join(fileURLToPath(dir), 'preview-status.json'), JSON.stringify({ bygget: start.toISOString() }) + '\n');
        logger.info(`Skrev preview-status.json (${start.toISOString()})`);
      },
    },
  };
}
