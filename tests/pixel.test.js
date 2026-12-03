// The main site's Meta Pixel (src/lib/pixel.js), the Lead's content_name
// (src/lib/contentName.js) and the landing URL's campaign details
// (src/lib/landing.js), in a fake window. A recording fbq stands in for
// Meta's, so the events can be read back.

import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'

const storage = new Map()
const listeners = new Map()
const calls = []
const fbq = (...args) => calls.push(args)

globalThis.window = {
  location: { pathname: '/', search: '?utm_source=facebook&utm_medium=paid&utm_campaign=c1&utm_content=ad2&utm_term=t&fbclid=abc' },
  fbq,
  addEventListener: (name, handler) => listeners.set(name, handler),
  removeEventListener: (name) => listeners.delete(name),
  dispatchEvent: (event) => listeners.get(event.type)?.(event),
}
// Enough DOM for the loader (src/lib/metaPixelLoader.js); tests/pixel-loader.test.js
// checks what it inserts.
const head = { children: [], appendChild(node) { this.children.push(node) } }
globalThis.document = {
  head,
  createElement: () => ({ src: '', async: false }),
  getElementsByTagName: () => head.children,
}
globalThis.localStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
}
globalThis.CustomEvent ??= class extends Event {
  constructor(type, init) {
    super(type)
    this.detail = init?.detail
  }
}

const { setConsent } = await import('../src/lib/consent.js')
const { initPixel, track, trackPageView } = await import('../src/lib/pixel.js')
const { contentNameFor } = await import('../src/lib/contentName.js')
const { attributionNow, captureLanding } = await import('../src/lib/landing.js')

const go = (pathname, search = '') => Object.assign(window.location, { pathname, search })
const tracked = () => calls.filter(([method]) => method === 'track')

beforeEach(() => {
  calls.length = 0
})

test('before consent, nothing reaches Meta', () => {
  trackPageView()
  track('Lead', { content_name: 'home' }, { eventId: 'abc12345' })
  assert.deepEqual(calls, [])
})

test('accepting sends the PageView of the page the visitor is on, once', () => {
  const stop = initPixel()
  go('/digital-marketing', '?utm_source=facebook')
  setConsent('accepted')
  assert.ok(calls.some(([method, id]) => method === 'init' && id === '3872072809596261'))
  assert.equal(window.fbq.disablePushState, true, "Meta's own history PageViews are off")
  assert.equal(window.fbq.allowDuplicatePageViews, true, 'fbevents.js sends the PageViews after the first one')
  assert.deepEqual(tracked(), [['track', 'PageView']])
  trackPageView()
  assert.equal(tracked().length, 1, 'the same path does not count twice')
  stop()
})

test('every route change is its own PageView', () => {
  go('/ai-technology')
  trackPageView()
  go('/')
  trackPageView()
  trackPageView()
  assert.deepEqual(tracked(), [['track', 'PageView'], ['track', 'PageView']])
})

test('the Lead carries its content_name and the event_id shared with the server', () => {
  track('Lead', { content_name: 'digital-marketing' }, { eventId: 'abc12345' })
  assert.deepEqual(tracked(), [['track', 'Lead', { content_name: 'digital-marketing' }, { eventID: 'abc12345' }]])
})

test('content_name is the page the form was sent from', () => {
  assert.equal(contentNameFor('/'), 'home')
  assert.equal(contentNameFor(''), 'home')
  assert.equal(contentNameFor('/digital-marketing'), 'digital-marketing')
  assert.equal(contentNameFor('/ai-technology/'), 'ai-technology')
  assert.equal(contentNameFor('/contact'), 'contact')
})

test("the landing URL's campaign details survive moving to another page", () => {
  captureLanding('?utm_source=facebook&utm_medium=paid&utm_campaign=c1&utm_content=ad2&utm_term=t')
  captureLanding('?utm_source=other')
  assert.deepEqual(attributionNow(''), {
    utm_source: 'facebook', utm_medium: 'paid', utm_campaign: 'c1', utm_content: 'ad2', utm_term: 't',
    fbclid: undefined, gclid: undefined,
  })
})
