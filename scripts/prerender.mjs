// Writes every route as a finished HTML page, plus 404.html, sitemap.xml and robots.txt.
import fs from 'node:fs/promises'
import path from 'node:path'
import { render, renderHead, routes, site } from '../.ssr/entry-server.js'

const template = await fs.readFile('dist/index.html', 'utf8')
const font = (await fs.readdir('dist/assets')).find((f) => /^baloo-da-2-latin-700.*\.woff2$/.test(f))
const preload = font ? `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />\n    ` : ''

const page = async (url) =>
  template
    .replace('<!--head-->', () => preload + renderHead(url))
    .replace('<!--app-->', await render(url).then((html) => () => html))

for (const url of routes) {
  const file = url === '/' ? 'dist/index.html' : `dist${url}/index.html`
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, await page(url))
}
await fs.writeFile('dist/404.html', await page('/404'))
await fs.writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${site.url}${r}</loc></url>`).join('\n')}\n</urlset>\n`)
await fs.writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`)
await fs.rm('.ssr', { recursive: true })
console.log(`Pre-rendered ${routes.length} pages`)
