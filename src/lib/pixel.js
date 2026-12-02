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
// does not add a second PageView of its own.

import { hasConsent, onConsentChange } from './consent.js'

export const PIXEL_ID = '3872072809596261'

let loaded = false
// The path of the last PageView sent, so a re-render, React's StrictMode
// double effect or an in-page anchor (#contact) never counts twice.
let lastPageView = null

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true

  // Meta's standard base code, minus the unconditional init/PageView.
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');

  // PageViews come from trackPageView() only (see the top of this file).
  window.fbq.disablePushState = true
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
