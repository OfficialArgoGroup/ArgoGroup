// Meta Pixel, loaded only after cookie consent.
//
// Nothing here touches facebook.net until the visitor has accepted cookies:
// before that, `track` is a no-op and events are dropped, not queued. If they
// later decline, the pixel is told to stop via fbq('consent', 'revoke').
//
// PageView: one per route. The site is a single-page app, so the pixel only
// sees the first URL unless we tell it; App.jsx calls trackPageView() after
// every route change, while the URL in the address bar is already the new
// one. Meta's own history listener is switched off (disablePushState) so it
// does not add a second PageView of its own, and allowDuplicatePageViews is
// on because fbevents.js otherwise drops every PageView after the first one
// of the page load, without an error. lastPageView below keeps them unique.

import { hasConsent, onConsentChange } from './consent.js'
import { loadFbevents } from './metaPixelLoader.js'

export const PIXEL_ID = '3872072809596261'

let loaded = false
// The path of the last PageView sent, so a re-render, React's StrictMode
// double effect or an in-page anchor (#contact) never counts twice.
let lastPageView = null

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true

  // Meta's base code (the fbq queue and fbevents.js), minus the unconditional
  // init/PageView, and with the script inserted even if fbq already existed.
  loadFbevents()

  // PageViews come from trackPageView() only (see the top of this file).
  window.fbq.disablePushState = true
  window.fbq.allowDuplicatePageViews = true
  window.fbq('consent', 'grant')
  window.fbq('init', PIXEL_ID)
}

/**
 * Sends a standard event, but only for a visitor who has accepted cookies.
 * `eventId`: the id Meta uses to keep one of a browser/server pair.
 */
export function track(event, params, { eventId } = {}) {
  if (!hasConsent()) return
  load()
  const options = eventId ? { eventID: eventId } : undefined
  if (options) window.fbq('track', event, params || {}, options)
  else if (params) window.fbq('track', event, params)
  else window.fbq('track', event)
}

/** PageView for the URL the visitor is on now, once per path. */
export function trackPageView() {
  if (typeof window === 'undefined' || !hasConsent()) return
  const path = window.location.pathname
  if (path === lastPageView) return
  lastPageView = path
  track('PageView')
}

/**
 * Sends the current page's PageView the moment the visitor accepts, and
 * revokes if they decline. Route changes are App.jsx's (trackPageView).
 * Returns a cleanup for effects.
 */
export function initPixel() {
  return onConsentChange((choice) => {
    if (choice === 'accepted') trackPageView()
    else if (loaded) window.fbq('consent', 'revoke')
  })
}
