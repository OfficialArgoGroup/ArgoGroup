// The Meta Pixel loader on the main site (src/lib/pixel.js →
// src/lib/metaPixelLoader.js): after consent, and only then, the page gets
// <script async src="https://connect.facebook.net/en_US/fbevents.js"> exactly
// once, whether the visitor accepts on the banner or arrives with consent
// already stored. A fake DOM records what gets inserted; nothing is fetched.

import assert from 'node:assert/strict'
import { test } from 'node:test'

const FBEVENTS = 'https://connect.facebook.net/en_US/fbevents.js'

globalThis.CustomEvent ??= class extends Event {
  constructor(type, init) {
    super(type)
    this.detail = init?.detail
  }
}

/** A fresh window, document and localStorage, and a fresh copy of pixel.js. */
let run = 0
async function page({ consent = null, path = '/digital-marketing' } = {}) {
  const storage = new Map(consent ? [['argo_cookie_consent', consent]] : [])
  const listeners = new Map()
  const head = {
    children: [],
    insertBefore(node, before) {
      this.children.splice(this.children.indexOf(before), 0, node)
      node.parentNode = this
    },
    appendChild(node) {
      this.children.push(node)
      node.parentNode = this
    },
  }
  // The page's own bundle, as in dist/*.html: the first <script> in <head>.
  head.appendChild({ tagName: 'SCRIPT', src: 'https://www.groupargous.com/assets/index.js', async: false })

  globalThis.window = {
    location: { pathname: path, search: '' },
    addEventListener: (name, handler) => listeners.set(name, handler),
    removeEventListener: (name) => listeners.delete(name),
    dispatchEvent: (event) => listeners.get(event.type)?.(event),
  }
  globalThis.document = {
    head,
    documentElement: head,
    createElement: (tagName) => ({ tagName: tagName.toUpperCase(), src: '', async: false }),
    getElementsByTagName: (tagName) => head.children.filter((node) => node.tagName === tagName.toUpperCase()),
  }
  globalThis.localStorage = {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  }

  run += 1
  const pixel = await import(`../src/lib/pixel.js?page=${run}`)
  const consentModule = await import('../src/lib/consent.js')
  const fbevents = () => head.children.filter((node) => node.src === FBEVENTS)
  const queued = () => (window.fbq?.queue ?? []).map((args) => [...args])
  return { ...pixel, setConsent: consentModule.setConsent, head, fbevents, queued }
}

test('consent already stored: the first PageView inserts fbevents.js, async, once', async () => {
  const p = await page({ consent: 'accepted' })
  const stop = p.initPixel()
  p.trackPageView() // App.jsx, on the first render

  assert.equal(p.fbevents().length, 1, 'one fbevents.js in the page')
  const [script] = p.fbevents()
  assert.equal(script.async, true)
  assert.equal(p.head.children[0], script, 'before the first script, as Meta places it')
  assert.equal(typeof window.fbq, 'function')
  assert.deepEqual(p.queued(), [
    ['consent', 'grant'],
    ['init', '3872072809596261'],
    ['track', 'PageView'],
  ])

  window.location.pathname = '/ai-technology'
  p.trackPageView()
  p.track('Lead', { content_name: 'ai-technology' }, { eventId: 'abc12345' })
  assert.equal(p.fbevents().length, 1, 'later events never add a second script')
  stop()
})

test('accepting on the banner inserts fbevents.js at that moment, once', async () => {
  const p = await page()
  const stop = p.initPixel()
  p.trackPageView()
  assert.equal(p.fbevents().length, 0, 'nothing before consent')
  assert.equal(window.fbq, undefined)

  p.setConsent('accepted')
  assert.equal(p.fbevents().length, 1)
  assert.equal(p.fbevents()[0].async, true)
  assert.deepEqual(p.queued().at(-1), ['track', 'PageView'], "the current page's PageView goes on accept")

  p.track('Lead', { content_name: 'digital-marketing' }, { eventId: 'abc12345' })
  p.setConsent('accepted')
  assert.equal(p.fbevents().length, 1, 'accepting again or tracking more never adds a second script')
  stop()
})

test('declined: no script and no fbq', async () => {
  const p = await page({ consent: 'declined' })
  const stop = p.initPixel()
  p.trackPageView()
  p.track('Lead', { content_name: 'home' }, { eventId: 'abc12345' })
  assert.equal(p.fbevents().length, 0)
  assert.equal(window.fbq, undefined)
  stop()
})

test('an fbq that already existed without its script still gets fbevents.js', async () => {
  const p = await page({ consent: 'accepted' })
  // A queue someone else created (another copy of Meta's code, an extension…)
  // that never inserted the script: Meta's base code would stop here.
  const calls = []
  window.fbq = Object.assign((...args) => calls.push(args), { queue: [] })
  p.trackPageView()
  assert.equal(p.fbevents().length, 1, 'the script is inserted anyway')
  assert.deepEqual(calls.map(([method]) => method), ['consent', 'init', 'track'], 'and the existing fbq keeps the events')
})
