# MarkOn website

Astro-websitet for MarkOn A/S. Regler for design, tekst og arbejdsgang står i [CLAUDE.md](CLAUDE.md).

- `npm run build` bygger sitet. Med `PAYLOAD_URL` sat hentes indholdet fra Payload CMS; ellers fra `src/content/`.
- **CMS:** Payload 3 i [`cms/`](cms/). Opsætning og præcis hvilke miljøvariabler der skal sættes i Netlify, og hvor du finder dem: [cms/README.md](cms/README.md).
