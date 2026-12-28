import { findProject, projects } from '../content/projects'
import { site } from '../content/site'

interface Meta { title: string; description: string; image: string }

const pages: Record<string, { title: string; description: string }> = {
  '/': { title: `${site.name}, graphic designer in Dhaka`, description: site.description },
  '/work': { title: `Work | ${site.name}`, description: 'Social posts, packaging, labels, logos and motion graphics by Jibon Ahmed.' },
  '/about': { title: `About | ${site.name}`, description: 'About Jibon Ahmed: the tools behind the work and how a project runs.' },
  '/freebies': { title: `Freebies | ${site.name}`, description: 'Free design templates: a post grid, a story safe zone and a box dieline.' },
  '/contact': { title: `Contact | ${site.name}`, description: 'Email or WhatsApp Jibon Ahmed about a design project or a full-time role.' },
}

export const routes = [...Object.keys(pages), ...projects.map((p) => `/work/${p.slug}`)]

export function getMeta(path: string): Meta {
  const clean = path.replace(/\/+$/, '') || '/'
  const project = clean.startsWith('/work/') ? findProject(clean.slice(6)) : undefined
  if (project) {
    return { title: `${project.title} | ${site.name}`, description: project.summary, image: `/images/${project.cover}-808.webp` }
  }
  return { ...(pages[clean] ?? { title: `Page not found | ${site.name}`, description: site.description }), image: '/share.jpg' }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Head tags written into each pre-rendered page. */
export function renderHead(path: string): string {
  const { title, description, image } = getMeta(path)
  const url = site.url + (path === '/' ? '/' : path)
  const person = {
    '@type': 'Person', name: site.name, jobTitle: site.role, url: site.url, email: site.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
    sameAs: [site.behance, site.facebook],
  }
  const project = findProject(path.slice(6))
  const data = project
    ? { '@context': 'https://schema.org', '@type': 'CreativeWork', name: project.title, description, image: site.url + image, url, creator: person }
    : { '@context': 'https://schema.org', ...person }
  const known = routes.includes(path)
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    known ? `<link rel="canonical" href="${url}" />` : '<meta name="robots" content="noindex" />',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${site.url}${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}
