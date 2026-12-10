/*
 * Forhåndsbilleder til "Tilføj sektion" i Payload: ét lille billede pr. sektionstype (cms/public/blokke/<type>.webp),
 * taget af et eksempel på det byggede website. Blokkene i src/blocks/index.ts viser dem (imageURL).
 *
 * Kør fra cms/:  npm run blokbilleder
 * Kræver Playwright med Chromium (npx playwright install chromium). Bygger websitet fra JSON-filerne i en
 * midlertidig mappe med en ekstra eksempelside (til sektionstyper, som ingen side bruger endnu), så dist/ ikke røres.
 */
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import { createRequire } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const require = createRequire(import.meta.url)
const dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(dirname, '..', '..')
const SIDER = path.join(ROOT, 'src/content/sider')
const OUT = path.join(ROOT, 'cms/public/blokke')
const WIDTH = 480
const HEIGHT = 300 // 16:10, beskåret fra toppen af sektionen

function loadPlaywright() {
  for (const p of ['playwright', '/opt/node22/lib/node_modules/playwright']) {
    try {
      return require(p)
    } catch {}
  }
  console.error('Playwright mangler: npm i -D playwright && npx playwright install chromium')
  process.exit(1)
}

// Eksempler på sektionstyper, som ingen side bruger endnu (pladsholdere, ikke rigtig tekst).
const EKSEMPEL = {
  url: '/blok-eksempler/',
  seo: { title: 'Eksempler | MarkOn', description: 'Eksempler på sektioner til CMS\'et.', noindex: true },
  blocks: [
    {
      type: 'text',
      heading: 'Privatlivs**politik**',
      items: [
        { kind: 'text', text: 'Brødtekst i én kolonne. **Fed**, *kursiv* og [links](/kontakt/) kan bruges.' },
        { kind: 'subheading', text: 'Mellem**overskrift**' },
        { kind: 'text', text: 'Brødtekst i korte afsnit.' },
        { kind: 'list', points: ['Punkt', 'Punkt', 'Punkt'] },
        { kind: 'subheading', text: 'Mellem**overskrift**' },
        { kind: 'text', text: 'Brødtekst.' },
      ],
    },
    {
      type: 'productGroups',
      heading: 'Overskrift med **nøgleord**',
      body: ['Brødtekst i korte afsnit.'],
      items: ['chokolader-skaal', 'flaske-fra-siden', 'hoodie-forfra-stand'].map((f) => ({
        title: 'Titel',
        text: 'Kort tekst',
        image: { src: `../../assets/images/${f}.avif`, alt: '' },
      })),
    },
    {
      type: 'team',
      heading: 'Overskrift med **nøgleord**',
      text: 'Kort tekst.',
      members: [1, 2, 3, 4].map(() => ({ photo: { alt: '', placeholder: '[FOTO]' }, name: 'Navn', role: 'Rolle', link: { label: 'Mail', href: '#' } })),
    },
  ],
}

const pages = fs
  .readdirSync(SIDER)
  .filter((f) => f.endsWith('.json'))
  .sort()
  .map((f) => JSON.parse(fs.readFileSync(path.join(SIDER, f), 'utf8')))
  .concat([EKSEMPEL])

// Første eksempel på hver type (sektioner skjult på desktop springes over).
const examples = new Map()
for (const p of pages) {
  p.blocks.forEach((b, i) => {
    if (!examples.has(b.type)) examples.set(b.type, { url: p.url, index: i, count: p.blocks.length })
  })
}

// Byg til en midlertidig mappe med eksempelsiden.
const tmpFile = path.join(SIDER, '_blok-eksempler.json')
const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'blokke-'))
fs.writeFileSync(tmpFile, JSON.stringify(EKSEMPEL, null, 2))
try {
  const r = spawnSync('npx', ['astro', 'build', '--outDir', outDir], { cwd: ROOT, stdio: 'inherit', env: { ...process.env, PAYLOAD_URL: '' } })
  if (r.status !== 0) throw new Error('Buildet fejlede')
} finally {
  fs.rmSync(tmpFile, { force: true })
}

// Lille statisk server til buildet.
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  if (p.endsWith('/')) p += 'index.html'
  const file = path.join(outDir, p)
  if (!file.startsWith(outDir) || !fs.existsSync(file)) return res.writeHead(404).end()
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(0, r))
const base = `http://localhost:${server.address().port}`

const { chromium } = loadPlaywright()
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' })
fs.mkdirSync(OUT, { recursive: true })
async function save(type, img) {
  const file = path.join(OUT, `${type}.webp`)
  await img.flatten({ background: '#F7F1EA' }).webp({ quality: 72 }).toFile(file)
  process.stdout.write(`${(fs.statSync(file).size / 1024).toFixed(1).padStart(5)} kB  `)
}
let ok = 0
for (const [type, ex] of examples) {
  await page.goto(base + ex.url, { waitUntil: 'networkidle' })
  // Billeder under folden indlæses først, når de er synlige.
  await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = 'eager')))
  await page.waitForLoadState('networkidle')
  const el = await page.evaluateHandle(
    ({ index, count }) => {
      const kids = [...document.querySelector('main').children].filter((c) => !c.matches('nav.crumbs, script, style, dialog, template'))
      return kids.length === count ? kids[index] : null
    },
    ex,
  )
  const box = el.asElement() && (await el.asElement().boundingBox())
  if (!box) {
    console.warn(`${type}: sektionen blev ikke fundet på ${ex.url}`)
    continue
  }
  // Skærmbillede af sektionen i fuld bredde, højst 16:10 (høje sektioner beskæres fra toppen, lave får baggrundsfarve om sig).
  const h = Math.min(box.height, Math.round((1440 * HEIGHT) / WIDTH))
  const png = await page.screenshot({ clip: { x: 0, y: box.y, width: 1440, height: Math.max(1, h) }, fullPage: true })
  await save(type, sharp(png).resize(WIDTH, HEIGHT, { fit: 'contain', background: '#F7F1EA' }))
  console.log(`${type.padEnd(14)} ${ex.url} #${ex.index + 1}`)
  ok++
}
// "Genbrugelig sektion" har intet eget udseende: et enkelt billede med teksten.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}"><rect width="100%" height="100%" fill="#F7F1EA"/>
<rect x="40" y="70" width="${WIDTH - 80}" height="${HEIGHT - 140}" rx="24" fill="#FFFFFF" stroke="#EFE5DA" stroke-width="2" stroke-dasharray="8 6"/>
<text x="50%" y="${HEIGHT / 2 - 6}" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-size="22" font-weight="300" fill="#9D5656">Genbrugelig <tspan font-weight="700">sektion</tspan></text>
<text x="50%" y="${HEIGHT / 2 + 24}" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-size="14" fill="#6B3A3A">Fra Indhold → Genbrugelige sektioner</text></svg>`
await save('genbrugelig', sharp(Buffer.from(svg)))
await browser.close()
server.close()
fs.rmSync(outDir, { recursive: true, force: true })
console.log(`${ok} af ${examples.size} billeder i ${path.relative(ROOT, OUT)}`)
