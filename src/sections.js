// The site's menu, in order: header, mobile menu and footer all read it, so the
// three can never drift apart. `key` indexes t.nav. With `section`, the link
// goes to that id inside the page, from anywhere on the site (AnchorLink.jsx).
// The footer only repeats the ones marked `footer`.
export const MENU = [
  { key: 'marketing', page: '/digital-marketing' },
  { key: 'technology', page: '/ai-technology' },
  { key: 'creative', page: '/creative-brand' },
  { key: 'about', page: '/about', footer: true },
  { key: 'work', page: '/about', section: 'work', footer: true },
  { key: 'faq', page: '/', section: 'faq', footer: true },
]

// The anchors before they were in English (until 2026-10). Links already
// shared with them still land on the right section (ScrollToTop.jsx).
export const OLD_ANCHORS = {
  servicios: 'services',
  proceso: 'how-we-operate',
  'por-que-argo': 'why-argo',
  contacto: 'contact',
}
