// The `content_name` of the main site's Meta Lead: the page the contact form
// was sent from. Shared by the browser (ContactForm.jsx, the Pixel's Lead)
// and the server (server/lead.js, the Conversions API's), so both halves of
// the pair say the same.
//
//   /                   → home
//   /digital-marketing  → digital-marketing
//   /ai-technology      → ai-technology
//   /creative-brand, /contact… → their own first path segment
//
// The English pages (/en/, /en/digital-marketing…) give the same names as
// their Spanish twins, so the Meta events do not depend on the language.

export function contentNameFor(pathname) {
  const segments = String(pathname || '/').split(/[?#]/)[0].split('/').filter(Boolean)
  const first = segments[0] === 'en' ? segments[1] : segments[0]
  const name = (first || 'home').toLowerCase()
  return /^[a-z0-9-]{1,40}$/.test(name) ? name : 'other'
}
