// @ts-check
import { defineConfig } from 'astro/config';
import viderestillinger from './src/integrations/viderestillinger.mjs';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Viderestillinger (301/302) fra CMS'et skrives i dist/_redirects til Netlify.
  integrations: [viderestillinger()],
});
