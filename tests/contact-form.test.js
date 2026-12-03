// The main site's contact form, the same on the home, /contact and the service
// pages: which fields are required, how the phone is checked, and the built
// pages showing it. Requires a build (`npm test` runs one).

import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'

import { fieldError, REQUIRED } from '../src/lib/contactFields.js'
import { translations } from '../src/i18n.js'

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
if (!existsSync(join(DIST, 'index.html'))) {
  throw new Error('dist/ is missing — run `npm run build` before the tests')
}
const page = (slug) => readFileSync(join(DIST, `${slug}.html`), 'utf8')
const form = (html) => html.match(/<form class="form-grid"[\s\S]*?<\/form>/)?.[0]

// Every page with the contact form, each with its built file.
const PAGES = {
  '/': 'index',
  '/contact': 'contact',
  '/digital-marketing': 'digital-marketing',
  '/ai-technology': 'ai-technology',
  '/creative-brand': 'creative-brand',
}
const FIELDS = ['name', 'email', 'phone', 'company', 'subject', 'message']

const field = (html, name) => {
  const match = html.match(new RegExp(`<div class="form-field[^"]*"><label for="f-${name}">([\\s\\S]*?)</label>(?:<div class="phone">[\\s\\S]*?</button>)?(<(?:input|textarea)[^>]*>)`))
  assert.ok(match, `${name} is on the form`)
  return { label: match[1], control: match[2] }
}

test('every contact form: name, email, phone and company required; subject and message optional', () => {
  assert.deepEqual(REQUIRED, ['name', 'email', 'phone', 'company'])
  for (const lang of ['es', 'en']) {
    const messages = translations[lang].contactForm
    for (const name of FIELDS) {
      const expected = REQUIRED.includes(name) ? messages.err_required : null
      assert.equal(fieldError(name, '   ', messages, { country: 'ES', lang }), expected, `${lang} ${name}`)
    }
  }
})

test('the phone is checked against the country selected, in both languages', () => {
  const es = translations.es.contactForm
  const en = translations.en.contactForm
  assert.equal(fieldError('phone', '61234567', es, { country: 'ES', lang: 'es' }), 'Este número es demasiado corto para España (+34).')
  assert.equal(fieldError('phone', '6123456789', es, { country: 'ES', lang: 'es' }), 'Este número es demasiado largo para España (+34).')
  assert.equal(fieldError('phone', '305555123', en, { country: 'US', lang: 'en' }), 'This number is too short for United States (+1).')
  assert.equal(fieldError('phone', '30555512345', en, { country: 'US', lang: 'en' }), 'This number is too long for United States (+1).')
  assert.equal(fieldError('phone', 'call me', es, { country: 'ES', lang: 'es' }), es.err_phone)
  assert.equal(fieldError('phone', '612 345 678', es, { country: 'ES', lang: 'es' }), null)
  assert.equal(fieldError('phone', '(305) 555-1234', en, { country: 'US', lang: 'en' }), null)
  // The same 9 digits are fine for Spain and too short for the US.
  assert.equal(fieldError('phone', '612345678', en, { country: 'US', lang: 'en' }), 'This number is too short for United States (+1).')
  // A number with its own prefix is checked against that prefix's country.
  assert.equal(fieldError('phone', '+34 612 345 678', en, { country: 'US', lang: 'en' }), null)
  for (const lang of ['es', 'en']) {
    const f = translations[lang].contactForm
    for (const key of ['err_phone', 'err_phone_short', 'err_phone_long', 'phone_country', 'phone_search', 'phone_none']) {
      assert.ok(f[key], `${lang}.${key}`)
    }
    assert.ok(!('err_phone_min' in f) && !('ph_phone' in f), `${lang}: the 9-digit rule and the fixed placeholder are gone`)
  }
})

test('every built page with the form marks exactly the four required fields with *', () => {
  for (const [path, file] of Object.entries(PAGES)) {
    const html = form(page(file))
    assert.ok(html, `${path} has the contact form`)
    for (const name of FIELDS) {
      const { label, control } = field(html, name)
      if (REQUIRED.includes(name)) {
        assert.match(label, /class="req" aria-hidden="true"> \*/, `${path} ${name} has *`)
        assert.match(control, /\srequired=""/, `${path} ${name} is required`)
      } else {
        assert.doesNotMatch(label, /class="req"/, `${path} ${name} has no *`)
        assert.doesNotMatch(control, /\srequired=""/, `${path} ${name} is optional`)
      }
    }
  }
})

test('the hidden Company URL trap stays hidden, empty and not required', () => {
  for (const [path, file] of Object.entries(PAGES)) {
    const html = form(page(file))
    const trap = html.match(/<div class="form-trap" aria-hidden="true"><label for="f-company_url">Company URL<\/label>(<input[^>]*>)<\/div>/)
    assert.ok(trap, `${path}: trap is inside the aria-hidden wrapper`)
    assert.match(trap[1], /tabindex="-1"/)
    assert.match(trap[1], /value=""/)
    assert.doesNotMatch(trap[1], /required/)
  }
})

test('the privacy policy describes the form as it is', () => {
  const html = page('privacy-policy')
  assert.match(html, /Phone country code:<\/span> Every form stores your phone or WhatsApp number in international format/)
  assert.match(html, /home page, the contact page and the service pages\), we collect your name, email address, phone or WhatsApp number and company name and, if you provide them, a subject and message\./)
  assert.doesNotMatch(html, /company name \(if provided\)/)
})

test('agents read the same required fields on /contact and the service pages', async () => {
  const { markdownFor } = await import('../src/content/markdown.js')
  for (const path of ['/contact', '/digital-marketing', '/creative-brand']) {
    const md = markdownFor(path, { lang: 'en' })
    assert.match(md, /\(required, with its country code\)/, path)
    assert.doesNotMatch(md, /Subject \(required\)|Message \(required\)/, path)
  }
})
