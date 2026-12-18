/**
 * Astra Dental Clinic Website
 * Author: Justonclik Team
 * Copyright (c) Justonclik 2026
 * All Rights Reserved
 * Contact: justonclick@2026
 *
 * Runs after `vite build`.
 *
 * GitHub Pages has no server-side routing: a request for /dental-implants used
 * to hit 404.html (HTTP 404) and then redirect into the app. Google treats
 * that as "page not found", and link previews (WhatsApp, Facebook, LinkedIn)
 * only ever saw the home page's title.
 *
 * This script writes dist/<route>.html for every route in src/seo/pageMeta.js
 * (GitHub Pages serves /about from about.html with HTTP 200), each with its
 * own <title>, description, canonical, Open Graph and Twitter tags. The React
 * app then loads normally on top. It also regenerates dist/sitemap.xml.
 */

import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { pageMeta } from '../src/seo/pageMeta.js'
import { siteConfig } from '../src/constants/siteConfig.js'
import { buildLocalBusinessSchema } from '../src/services/schemaService.js'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dist = path.join(root, 'dist')
const base = siteConfig.canonicalBaseUrl
const ogImage = `${base}/og-image.jpg`
const template = readFileSync(path.join(dist, 'index.html'), 'utf8')

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const urlFor = (p) => (p === '/' ? `${base}/` : `${base}${p}`)

function setTag(html, pattern, replacement, label, route) {
  if (!pattern.test(html)) throw new Error(`prerender-seo: ${label} not found in index.html (route ${route})`)
  return html.replace(pattern, replacement)
}

function renderPage(route, meta) {
  const title = esc(meta.title)
  const description = esc(meta.description)
  const canonical = urlFor(meta.canonical || route)
  let html = template

  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, '<title>', route)
  const metaTags = [
    ['name', 'description', description],
    ['name', 'keywords', esc(meta.keywords || '')],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', canonical],
    ['property', 'og:image', ogImage],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    ['name', 'twitter:image', ogImage],
  ]
  for (const [attr, key, value] of metaTags) {
    const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`)
    html = setTag(html, re, `<meta ${attr}="${key}" content="${value}" />`, `meta ${key}`, route)
  }
  html = setTag(
    html,
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonical}" />`,
    'canonical',
    route,
  )

  // Business schema in the raw HTML for the pages that describe the clinic.
  // data-page-schema lets SEOComponent replace it once React loads (no duplicates).
  if (route === '/' || route === '/contact') {
    const json = JSON.stringify(buildLocalBusinessSchema()).replace(/</g, '\\u003c')
    html = html.replace(
      '</head>',
      `    <script type="application/ld+json" data-page-schema="static">${json}</script>\n  </head>`,
    )
  }
  return html
}

const today = new Date().toISOString().slice(0, 10)
const sitemapUrls = []

for (const [route, meta] of Object.entries(pageMeta)) {
  const html = renderPage(route, meta)
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`
  writeFileSync(path.join(dist, file), html)

  if (meta.sitemap !== false && !meta.canonical) {
    sitemapUrls.push(
      `  <url>\n    <loc>${urlFor(route)}</loc>\n    <lastmod>${today}</lastmod>\n` +
        `    <changefreq>${meta.changefreq || 'monthly'}</changefreq>\n` +
        `    <priority>${meta.priority || '0.5'}</priority>\n  </url>`,
    )
  }
}

writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join('\n')}\n</urlset>\n`,
)

console.log(`prerender-seo: wrote ${Object.keys(pageMeta).length} pages and sitemap.xml (${sitemapUrls.length} URLs)`)
