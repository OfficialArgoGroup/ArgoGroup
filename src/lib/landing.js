// What the visitor's first URL on the site said about the campaign.
//
// The site is a single-page app: someone can land on /digital-marketing?utm_…
// from an ad, move to another page and send the form from there, and by then
// the query string is gone from the address bar. main.jsx calls
// captureLanding() once, before React starts, and the contact form reads the
// landing's values from here. Kept in memory for this visit only: nothing is
// written to the browser's storage.

export const ATTRIBUTION_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid']

let landing = null

const read = (search) => {
  const params = new URLSearchParams(search)
  return Object.fromEntries(ATTRIBUTION_PARAMS.map((name) => [name, params.get(name) || undefined]))
}

const hasAny = (values) => ATTRIBUTION_PARAMS.some((name) => values[name])

/** Remembers the landing URL's campaign details. Only the first call counts. */
export function captureLanding(search = window.location.search) {
  if (!landing) landing = read(search)
  return landing
}

/**
 * The campaign details for a lead: the landing URL's, or, when the visitor
 * arrived without any, the current page's.
 */
export function attributionNow(currentSearch = window.location.search) {
  if (landing && hasAny(landing)) return landing
  return read(currentSearch)
}
