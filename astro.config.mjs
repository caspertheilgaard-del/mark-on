// @ts-check
import { defineConfig } from 'astro/config';
import viderestillinger from './src/integrations/viderestillinger.mjs';
import previewStatus from './src/integrations/preview-status.mjs';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Viderestillinger (301/302) fra CMS'et skrives i dist/_redirects til Netlify.
  // Preview-buildet (PAYLOAD_DRAFTS=true) skriver dist/preview-status.json med byggetidspunktet.
  integrations: [viderestillinger(), previewStatus()],
});
