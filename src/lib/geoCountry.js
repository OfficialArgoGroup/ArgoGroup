// The visitor's country (ISO 3166-1 alpha-2) from /api/geo (server/geo.js),
// asked once per page and shared: the landings' cookie rule
// (src/landing/shared/region.js) and the phone field's default country code
// (src/lib/usePhoneCountry.js). Null when unknown, slow or failed.

export const GEO_ENDPOINT = '/api/geo'
const GEO_TIMEOUT_MS = 2500

// Testing outside production: ?geo=US (or any code) on localhost or a Deploy
// Preview stands in for the visitor's country. Ignored on groupargous.com.
function testCountry() {
  if (/(^|\.)groupargous\.com$/.test(window.location.hostname)) return null
  const forced = new URLSearchParams(window.location.search).get('geo')
  return forced ? forced.toUpperCase() : null
}

async function lookUp() {
  const forced = testCountry()
  if (forced) return forced
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), GEO_TIMEOUT_MS)
  try {
    const response = await fetch(GEO_ENDPOINT, { cache: 'no-store', signal: controller.signal })
    if (!response.ok) return null
    const { country } = await response.json()
    return /^[A-Z]{2}$/.test(country) ? country : null
  } catch {
    // No answer (vite dev has no /api/geo, or the network failed).
    return null
  } finally {
    window.clearTimeout(timer)
  }
}

let pending = null

/** Resolves with the visitor's country code, or null. One request per page. */
export function visitorCountry() {
  pending ??= lookUp()
  return pending
}
