// The three services, each with its own page. Positional: entry N is
// t.services.items[N] in src/i18n.js, in both languages.
//
// `crm` is the `servicio` the contact form sends from that page (contract with
// the CRM, see src/landing/shared/crm.js). The CRM has no value for creative
// and brand yet, so it goes as 'otro'; `pagina` (the page's URL) still tells
// the three pages apart. Pending: add 'creatividad_marca' in argo-planning.
export const SERVICE_PAGES = [
  {
    path: '/digital-marketing',
    crm: 'marketing_digital',
  },
  {
    path: '/ai-technology',
    crm: 'sistemas_ia',
  },
  {
    path: '/creative-brand',
    crm: 'otro',
  },
]

export const servicePageIndex = (path) => SERVICE_PAGES.findIndex((page) => page.path === path)
