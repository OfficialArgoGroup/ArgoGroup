// Single source of truth for site identity.
// Consumed by the SSR/prerender pipeline (JSON-LD, sitemap, llms.txt, markdown
// variants), by the SEO component, and by the tests.

export const SITE_ORIGIN = 'https://www.groupargous.com'

export const site = {
  origin: SITE_ORIGIN,
  url: `${SITE_ORIGIN}/`,
  name: 'Group ARGO',
  legalName: 'ARGO Group',
  alternateNames: ['ARGO Group', 'ARGO'],
  email: 'info@groupargous.com',
  telephone: '+34685162838',
  telephoneDisplay: '+34 685 162 838',
  whatsapp: 'https://wa.me/34685162838',
  logo: `${SITE_ORIGIN}/argo-logo.png`,
  image: `${SITE_ORIGIN}/og-image.jpg`,
  sameAs: [
    'https://www.linkedin.com/company/group-argo/',
    'https://www.instagram.com/group_argo/',
  ],
  locations: [
    { name: 'Barcelona', addressLocality: 'Barcelona', addressCountry: 'ES' },
    { name: 'Miami', addressLocality: 'Miami', addressRegion: 'FL', addressCountry: 'US' },
  ],
  openingHours: 'Mo-Fr 09:00-18:00',
  languages: ['en', 'es'],
}

// Every route the SPA router serves. `prerender` drives the static HTML +
// markdown build; `sitemap` decides what ends up in sitemap.xml and llms.txt.
export const routes = [
  { path: '/', slug: 'index', sitemap: true, changefreq: 'weekly', priority: '1.0' },
  { path: '/about', slug: 'about', sitemap: true, changefreq: 'monthly', priority: '0.8' },
  { path: '/digital-marketing', slug: 'digital-marketing', sitemap: true, changefreq: 'monthly', priority: '0.9' },
  { path: '/ai-technology', slug: 'ai-technology', sitemap: true, changefreq: 'monthly', priority: '0.9' },
  { path: '/creative-brand', slug: 'creative-brand', sitemap: true, changefreq: 'monthly', priority: '0.9' },
  { path: '/contact', slug: 'contact', sitemap: true, changefreq: 'monthly', priority: '0.9' },
  { path: '/privacy-policy', slug: 'privacy-policy', sitemap: true, changefreq: 'yearly', priority: '0.3' },
  { path: '/cookie-policy', slug: 'cookie-policy', sitemap: true, changefreq: 'yearly', priority: '0.3' },
  { path: '/terms-of-service', slug: 'terms-of-service', sitemap: true, changefreq: 'yearly', priority: '0.3' },
  // Post-conversion confirmation page: reachable, but not a search entry point
  // (noindex, outside the sitemap and without hreflang).
  { path: '/thank-you', slug: 'thank-you', sitemap: false, noindex: true, changefreq: 'yearly', priority: '0.1' },
]

// ── Languages ──────────────────────────────────────────────────────────────
// Spanish lives at the site's original addresses (/, /about…) and is what the
// site opens in. English has its own addresses under /en/ (/en/, /en/about…),
// so search engines can index both. Each page links the other with hreflang;
// x-default points at English, the version for everyone who does not search
// in Spanish.
export const LANGS = ['es', 'en']
export const DEFAULT_LANG = 'es'
export const X_DEFAULT_LANG = 'en'
const PREFIX = { es: '', en: '/en' }
export const OG_LOCALE = { es: 'es_ES', en: 'en_US' }

/** The address of a page (its Spanish path, e.g. '/about') in a language: '/en/about', '/en/' for the home. */
export function localizedPath(path, lang = DEFAULT_LANG) {
  const prefix = PREFIX[lang] || ''
  if (!prefix) return path
  return path === '/' ? `${prefix}/` : `${prefix}${path}`
}

/** '/en/about' → { lang: 'en', path: '/about' }; '/about' → { lang: 'es', path: '/about' }. */
export function splitLang(pathname) {
  const clean = String(pathname || '/')
  const match = clean.match(/^\/en(\/.*)?$/)
  if (match) return { lang: 'en', path: match[1] && match[1] !== '/' ? match[1].replace(/\/+$/, '') || '/' : '/' }
  return { lang: DEFAULT_LANG, path: clean }
}

export const canonicalFor = (path) => {
  if (path === '/') return `${SITE_ORIGIN}/`
  // The English home is /en/ (en/index.html), never /en.
  if (path === '/en') return `${SITE_ORIGIN}/en/`
  return `${SITE_ORIGIN}${path}`
}

/** Absolute URL of a page (by its Spanish path) in a language. */
export const urlFor = (path, lang = DEFAULT_LANG) => canonicalFor(localizedPath(path, lang))

// Path of the text/markdown alternate representation for an HTML route. The
// markdown mirror is one per page, in English, for both language versions.
export const markdownPathFor = (path) => {
  const route = routes.find((r) => r.path === splitLang(path).path)
  return route ? `/${route.slug}.md` : null
}
