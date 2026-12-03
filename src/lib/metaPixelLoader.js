// Loads Meta's fbevents.js, once. Shared by the main site (src/lib/pixel.js)
// and the landings (src/landing/shared/tracking.js); both call it only after
// the visitor's consent allows it.
//
// Meta's base code does two things: it creates the `fbq` queue and inserts
// <script async src=".../fbevents.js">. But it skips both when `window.fbq`
// already exists, so if anything defined fbq first (another copy of the code,
// a browser extension, a tag manager), the script was never inserted and the
// events stayed queued forever. Here the two steps are separate: the queue is
// created only if missing, and the script is inserted whenever the page does
// not already have it.

export const FBEVENTS_SRC = 'https://connect.facebook.net/en_US/fbevents.js'

function createQueue() {
  const fbq = function () {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments)
    else fbq.queue.push(arguments)
  }
  if (!window._fbq) window._fbq = fbq
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  window.fbq = fbq
}

const hasScript = () => [...document.getElementsByTagName('script')].some((script) => script.src === FBEVENTS_SRC)

/** Makes sure `window.fbq` exists and fbevents.js is in the page, exactly once. */
export function loadFbevents() {
  if (typeof window === 'undefined') return
  if (typeof window.fbq !== 'function') createQueue()
  if (hasScript()) return
  const script = document.createElement('script')
  script.async = true
  script.src = FBEVENTS_SRC
  const first = document.getElementsByTagName('script')[0]
  if (first?.parentNode) first.parentNode.insertBefore(script, first)
  else (document.head || document.documentElement).appendChild(script)
}
