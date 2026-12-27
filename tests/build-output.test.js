// Checks the artefacts scripts/prerender.mjs writes into dist/. Requires a
// build first; `npm test` runs one via the `pretest` script.

import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'

import { LANGS, canonicalFor, localizedPath, markdownPathFor, routes, site, urlFor } from '../src/site.js'
import { translations } from '../src/i18n.js'
import { SERVICE_PAGES } from '../src/services.js'

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist')

if (!existsSync(join(DIST, 'index.html'))) {
  throw new Error('dist/ is missing — run `npm run build` before the tests')
}

const read = (relative) => readFileSync(join(DIST, relative), 'utf8')

// Flat `<slug>.html`, so the host serves the canonical URL directly rather than
// redirecting /slug to /slug/.
const htmlFor = (path) => read(path === '/' ? 'index.html' : `${path.slice(1)}.html`)

test('the Search Console verification tag survives prerendering', () => {
  // Google re-checks this periodically; losing it silently un-verifies the
  // property and stops the sitemap being read.
  for (const route of routes) {
    assert.match(
      htmlFor(route.path),
      /<meta name="google-site-verification" content="[\w-]+" \/>/,
      `${route.path} must keep the verification tag`,
    )
  }
})

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', '#x27': "'", '#39': "'", nbsp: ' ' }

// Approximates what a crawler that does not execute JavaScript can read.
const visibleText = (html) => html
  .replace(/<script[\s\S]*?<\/script>/g, ' ')
  .replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, name) => ENTITIES[name] ?? match)
  .replace(/\s+/g, ' ')
  .trim()

const jsonLdOf = (html) => {
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(match, 'page must carry a JSON-LD block')
  return JSON.parse(match[1])
}

// ── 1. Content without JavaScript ──────────────────────────────────────────

test('every route is prerendered to a real HTML file', () => {
  for (const route of routes) {
    assert.doesNotThrow(() => htmlFor(route.path), `${route.path} must exist as static HTML`)
  }
})

test('the homepage carries an H1 and 500+ characters of text without JavaScript', () => {
  const html = htmlFor('/')
  assert.match(html, /<h1[\s>]/, 'homepage must have an H1 in the raw HTML')
  assert.ok(
    visibleText(html).length >= 500,
    `homepage raw text is ${visibleText(html).length} chars, expected at least 500`,
  )
})

test('every prerendered route has a heading and real body copy', () => {
  for (const route of routes) {
    const html = htmlFor(route.path)
    assert.match(html, /<h1[\s>]/, `${route.path} must have an H1`)
    assert.ok(visibleText(html).length >= 200, `${route.path} must have body copy in raw HTML`)
  }
})

// The pages agents check to decide a business is real before recommending it.
const TRUST_ANCHORS = ['/about', '/contact', '/privacy-policy']

test('every trust anchor page carries 500+ characters of its own content', () => {
  for (const path of TRUST_ANCHORS) {
    const length = visibleText(htmlFor(path)).length
    assert.ok(length >= 500, `${path} has ${length} chars of raw text, expected at least 500`)
  }
})

// The prerendered pages are in Spanish, the site's default (LangContext.jsx).
test('the about page states who, what and where in the raw HTML', () => {
  const text = visibleText(htmlFor('/about'))
  for (const fragment of ['Barcelona', 'Miami', 'marketing digital', 'en español y en inglés']) {
    assert.ok(text.includes(fragment), `/about must mention ${fragment}`)
  }
  assert.match(htmlFor('/about'), /"@type": "AboutPage"/, '/about must be typed as AboutPage in JSON-LD')
})

test('header and mobile menu carry the same five links, and the footer only contact details, in both languages', () => {
  const paths = ['/digital-marketing', '/ai-technology', '/creative-brand', '/about', '/#faq']
  for (const [page, prefix] of [['/', ''], ['/about', ''], ['/en/', '/en'], ['/en/about', '/en']]) {
    const html = page === '/en/' ? read('en/index.html') : htmlFor(page)
    for (const path of paths) {
      const links = html.split(`href="${prefix}${path}"`).length - 1
      assert.ok(links >= 2, `${page}: ${prefix}${path} must be in the header and the mobile menu`)
    }
    const footer = html.slice(html.indexOf('<footer class="footer"'), html.indexOf('</footer>'))
    for (const href of ['mailto:info@groupargous.com', 'https://wa.me/34685162838', ...site.sameAs]) {
      assert.ok(footer.includes(`href="${href}"`), `${page}: ${href} must be in the footer`)
    }
    for (const path of [...paths, '/contact']) {
      assert.ok(!footer.includes(`href="${prefix}${path}"`), `${page}: ${prefix}${path} must not be in the footer`)
    }
  }
  assert.match(htmlFor('/'), /id="faq"/)
})

test('the about page is reachable from every other page', () => {
  // A trust anchor nothing links to is one agents will not find.
  for (const route of routes.filter((r) => r.path !== '/thank-you')) {
    assert.match(htmlFor(route.path), /href="\/about"/, `${route.path} must link to /about`)
  }
})

test('agent-instructions.md names best-fit jobs and how to make contact', () => {
  const instructions = read('agent-instructions.md')
  assert.match(instructions, /^# .+agent instructions$/m)
  for (const heading of ['## When to use', '## Outside the listed service lines', '## How to make contact']) {
    assert.ok(instructions.includes(heading), `agent-instructions.md must have a "${heading}" section`)
  }
  assert.ok(instructions.includes(site.email), 'must give an email address')
  assert.ok(instructions.includes(canonicalFor('/contact')), 'must link the contact form')
  // Generic marketing copy does not read as guidance: require named platforms.
  for (const specific of ['HubSpot', 'Pipedrive', 'n8n', 'Make', 'LinkedIn Ads']) {
    assert.ok(instructions.includes(specific), `must name ${specific} as a concrete fit signal`)
  }
})

test('llms.txt carries when-to-use guidance and stays within the llmstxt.org shape', () => {
  const llms = read('llms.txt')
  assert.ok(llms.includes('**When to use this provider.**'), 'llms.txt must say when to use the provider')
  assert.ok(llms.includes('/agent-instructions.md'), 'llms.txt must link the full agent instructions')

  // llmstxt.org: H1, optional blockquote, free-form markdown with no headings,
  // then `##` sections of links. Anything between the blockquote and the first
  // `##` must therefore stay heading-free.
  const lines = llms.split('\n')
  assert.match(lines[0], /^# /, 'must open with an H1')
  const firstSection = lines.findIndex((line) => line.startsWith('## '))
  const freeForm = lines.slice(1, firstSection === -1 ? lines.length : firstSection)
  for (const line of freeForm) {
    assert.ok(!/^#{1,6} /.test(line), `free-form area must not contain a heading: ${line}`)
  }
})

test('the homepage renders its service and FAQ copy into the raw HTML', () => {
  const text = visibleText(htmlFor('/'))
  for (const service of translations.es.services.items) {
    assert.ok(text.includes(service.title), `raw HTML is missing service: ${service.title}`)
  }
  assert.ok(text.includes(translations.es.faq.items[0].q), 'raw HTML is missing the FAQ')
})

test('the homepage links each service block to its own page', () => {
  const html = htmlFor('/')
  for (const page of SERVICE_PAGES) {
    assert.match(html, new RegExp(`<a[^>]+class="service-tab service-link"[^>]+href="${page.path}"`), `missing link to ${page.path}`)
  }
})

test('each service page has its cards, its own steps and the contact form', () => {
  const t = translations.es
  SERVICE_PAGES.forEach((page, index) => {
    const service = t.services.items[index]
    const html = htmlFor(page.path)
    const text = visibleText(html)
    assert.match(html, new RegExp(`<h1[^>]*>${service.title}</h1>`), `${page.path}: the service is the H1`)
    for (const section of service.sections) {
      assert.ok(text.includes(section.heading), `${page.path}: missing card ${section.heading}`)
      for (const item of section.items) assert.ok(text.includes(item), `${page.path}: missing ${item}`)
    }
    assert.ok(html.includes(`aria-label="${service.methodTitle.title}"`), `${page.path}: missing its own steps heading`)
    for (const step of service.method) {
      assert.ok(text.includes(step.desc), `${page.path}: missing step ${step.title}`)
    }
    assert.ok(html.indexOf('id="how-we-operate"') < html.indexOf('id="contact"'), `${page.path}: steps come before the form`)
    assert.ok(html.includes('class="form-grid"'), `${page.path}: missing the contact form`)
  })
})

test('the app still mounts on a root node with the prerendered markup inside', () => {
  const html = htmlFor('/')
  assert.match(html, /<div id="root"><div class="min-h-screen/, 'markup must be inside #root')
  assert.match(html, /<script type="module"[^>]*src="\/assets\/index-[^"]+\.js"/, 'client bundle must still load')
})

test('reveal animations are neutralised when JavaScript is unavailable', () => {
  const html = htmlFor('/')
  assert.match(html, /<noscript>[\s\S]*\[data-reveal\][\s\S]*<\/noscript>/, 'noscript reveal rule missing')
  assert.match(html, /data-reveal=""/, 'reveal elements must be tagged')
})

// ── 2. Head metadata ───────────────────────────────────────────────────────

test('each route has exactly one title, description and canonical, and they are its own', () => {
  for (const route of routes) {
    const html = htmlFor(route.path)
    const meta = translations.es.meta.pages[route.path]

    assert.equal((html.match(/<title[\s>]/g) || []).length, 1, `${route.path} title count`)
    assert.equal((html.match(/name="description"/g) || []).length, 1, `${route.path} description count`)
    assert.equal((html.match(/rel="canonical"/g) || []).length, 1, `${route.path} canonical count`)

    assert.ok(html.includes(`href="${canonicalFor(route.path)}"`), `${route.path} canonical target`)
    assert.ok(
      html.includes(meta.description),
      `${route.path} must use its own description`,
    )
    assert.ok(
      html.includes(meta.title.replace(/&/g, '&amp;')),
      `${route.path} must use its own title`,
    )
  }
})

test('each route advertises its markdown alternate', () => {
  for (const route of routes) {
    assert.ok(
      htmlFor(route.path).includes(
        `<link rel="alternate" type="text/markdown" href="${site.origin}${markdownPathFor(route.path)}"/>`,
      ),
      `${route.path} must link its markdown twin`,
    )
  }
})

// ── 5. JSON-LD structured data ─────────────────────────────────────────────

test('the homepage ships an Organization, WebSite, WebPage and FAQPage graph', () => {
  const doc = jsonLdOf(htmlFor('/'))
  const types = doc['@graph'].flatMap((node) => node['@type'])

  assert.equal(doc['@context'], 'https://schema.org')
  for (const expected of ['Organization', 'WebSite', 'WebPage', 'FAQPage']) {
    assert.ok(types.includes(expected), `homepage JSON-LD is missing ${expected}`)
  }

  const organization = doc['@graph'][0]
  assert.equal(organization.name, site.name)
  assert.equal(organization.url, site.url)
  assert.ok(organization.description)
  assert.deepEqual(organization.sameAs, site.sameAs)
})

test('every route ships parseable JSON-LD pointing at its own URL', () => {
  for (const route of routes) {
    const doc = jsonLdOf(htmlFor(route.path))
    const page = doc['@graph'].find((node) => String(node['@id']).endsWith('#webpage'))
    assert.equal(page.url, canonicalFor(route.path), `${route.path} JSON-LD url`)
  }
})

// ── 3. Markdown variants ───────────────────────────────────────────────────

test('every route has a markdown twin with a heading and its canonical URL', () => {
  for (const route of routes) {
    const markdown = read(markdownPathFor(route.path).slice(1))
    assert.match(markdown, /^# .+/, `${markdownPathFor(route.path)} must start with an H1`)
    assert.ok(
      markdown.includes(canonicalFor(route.path)),
      `${markdownPathFor(route.path)} must state its canonical URL`,
    )
    assert.ok(markdown.length > 200, `${markdownPathFor(route.path)} must have content`)
  }
})

test('legal markdown is generated from the rendered page, not a stub', () => {
  const privacy = read('privacy-policy.md')
  assert.ok(privacy.includes('## 1. Who We Are'), 'privacy policy sections must be converted')
  assert.ok(privacy.includes('GDPR'), 'privacy policy body must be present')
  assert.ok(read('terms-of-service.md').includes('## 2. These Terms and Your Agreement'))
})

// ── 4. Machine-readable index ──────────────────────────────────────────────

test('sitemap.xml lists the indexable routes in both languages and nothing else', () => {
  const sitemap = read('sitemap.xml')
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/)
  assert.ok(sitemap.includes('http://www.sitemaps.org/schemas/sitemap/0.9'))
  assert.ok(sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'))

  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
  assert.deepEqual(
    locations,
    routes.filter((route) => route.sitemap).flatMap((route) => LANGS.map((lang) => urlFor(route.path, lang))),
  )
  // Every entry lists its language versions and x-default (English).
  const entries = sitemap.split('<url>').slice(1)
  for (const entry of entries) {
    for (const code of LANGS) assert.match(entry, new RegExp(`hreflang="${code}" href="https://`))
    assert.match(entry, /hreflang="x-default" href="https:\/\/www\.groupargous\.com\/en\//)
  }
  assert.ok(!locations.some((loc) => loc.endsWith('/thank-you')))
  for (const lastmod of [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)]) {
    assert.match(lastmod[1], /^\d{4}-\d{2}-\d{2}$/)
  }
})

test('robots.txt allows crawling and points at the sitemap', () => {
  const robots = read('robots.txt')
  assert.match(robots, /^User-agent: \*$/m)
  assert.match(robots, /^Allow: \/$/m)
  assert.ok(robots.includes(`Sitemap: ${site.origin}/sitemap.xml`))
  assert.ok(!/^Disallow: \/$/m.test(robots), 'the site must not be blocked')
})

test('llms.txt and llms-full.txt are published', () => {
  assert.match(read('llms.txt'), /^# Group ARGO\n\n> /)
  const full = read('llms-full.txt')
  for (const route of routes) {
    assert.ok(full.includes(canonicalFor(route.path)), `llms-full.txt must include ${route.path}`)
  }
})

// ── 404 ────────────────────────────────────────────────────────────────────

test('404.html is a real page that hands agents somewhere to go', () => {
  const html = read('404.html')
  assert.match(html, /<meta name="robots" content="noindex, follow"/)
  assert.match(html, /<h1>404 - Page not found<\/h1>/)

  const text = visibleText(html)
  for (const pointer of ['/llms.txt', '/sitemap.xml', '/contact', '/robots.txt']) {
    assert.ok(text.includes(pointer), `404 page must point at ${pointer}`)
  }
  // The markdown recovery block is rendered into the page itself, so an agent
  // sees it even when it did not negotiate for markdown.
  assert.ok(text.includes('# 404 - Page not found'), '404 page must embed its markdown body')
  assert.ok(text.includes('## Where to look next'))
})

test('404.md is the same recovery information as markdown', () => {
  const markdown = read('404.md')
  assert.match(markdown, /^# 404 - Page not found\n\n> /)
  assert.ok(markdown.includes(`${site.origin}/llms.txt`))
  assert.ok(markdown.includes(`${site.origin}/sitemap.xml`))
  assert.ok(markdown.includes(canonicalFor('/contact')))
})

// ── Languages: Spanish at the original addresses, English under /en/ ───────

const htmlIn = (path, lang) => {
  const localized = localizedPath(path, lang)
  return read(localized === '/' ? 'index.html' : localized.endsWith('/') ? `${localized.slice(1)}index.html` : `${localized.slice(1)}.html`)
}

test('every route is also prerendered in English under /en/', () => {
  for (const route of routes) {
    const html = htmlIn(route.path, 'en')
    assert.match(html, /<html lang="en"/, `${route.path}: /en version has <html lang="en">`)
    assert.ok(html.includes('content="en_US"'), `${route.path}: og:locale en_US`)
    assert.ok(html.includes('"inLanguage": "en"'), `${route.path}: JSON-LD inLanguage en`)
    assert.ok(html.includes(`<title>${translations.en.meta.pages[route.path].title.replace(/&/g, '&amp;')}</title>`), `${route.path}: English title`)
    assert.ok(html.includes(`<link rel="canonical" href="${urlFor(route.path, 'en')}"/>`), `${route.path}: English canonical`)
  }
})

test('indexable pages link both versions with hreflang and x-default to English', () => {
  for (const route of routes.filter((r) => !r.noindex)) {
    for (const lang of LANGS) {
      const html = htmlIn(route.path, lang)
      assert.ok(html.includes(`<link rel="canonical" href="${urlFor(route.path, lang)}"/>`), `${route.path} (${lang}): canonical to itself`)
      for (const code of LANGS) {
        assert.ok(html.includes(`<link rel="alternate" hrefLang="${code}" href="${urlFor(route.path, code)}"/>`), `${route.path} (${lang}): hreflang ${code}`)
      }
      assert.ok(html.includes(`<link rel="alternate" hrefLang="x-default" href="${urlFor(route.path, 'en')}"/>`), `${route.path} (${lang}): x-default`)
      assert.ok(!html.includes('name="robots"'), `${route.path} (${lang}): indexable`)
    }
  }
})

test('the thank-you page is noindex in both languages, without hreflang', () => {
  for (const lang of LANGS) {
    const html = htmlIn('/thank-you', lang)
    assert.match(html, /<meta name="robots" content="noindex, follow"\/>/, `/thank-you (${lang}) noindex`)
    assert.ok(!/hrefLang=/.test(html), `/thank-you (${lang}) has no hreflang`)
  }
})

test('internal links stay in the language of the page', () => {
  for (const route of routes) {
    const en = htmlIn(route.path, 'en')
    const es = htmlIn(route.path, 'es')
    const pagesHref = (html) => [...html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)].map((m) => m[1])
    for (const href of pagesHref(en)) assert.match(href, /^\/en\//, `${route.path} (en) links to ${href}`)
    for (const href of pagesHref(es)) assert.doesNotMatch(href, /^\/en\//, `${route.path} (es) links to ${href}`)
  }
})

test('the site opens in Spanish, with the markdown mirror still in English', () => {
  for (const route of routes) {
    const html = htmlFor(route.path)
    assert.match(html, /<html lang="es"/, `${route.path}: <html lang="es">`)
    assert.ok(html.includes('content="es_ES"'), `${route.path}: og:locale es_ES`)
    assert.ok(html.includes('"inLanguage": "es"'), `${route.path}: JSON-LD inLanguage es`)
  }
  assert.ok(read('about.md').includes('English and Spanish'), 'about.md stays in English')
})
