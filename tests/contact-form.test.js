// The main site's contact form on the two ad landings (/digital-marketing,
// /ai-technology): which fields are required, how the phone is checked, and
// the built pages showing it. Requires a build (`npm test` runs one).

import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'

import { fieldError, REQUIRED, REQUIRED_QUICK } from '../src/lib/contactFields.js'
import { translations } from '../src/i18n.js'
import { SERVICE_PAGES } from '../src/services.js'

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
if (!existsSync(join(DIST, 'index.html'))) {
  throw new Error('dist/ is missing — run `npm run build` before the tests')
}
const page = (slug) => readFileSync(join(DIST, `${slug}.html`), 'utf8')
const form = (html) => html.match(/<form class="form-grid"[\s\S]*?<\/form>/)[0]

const LANDINGS = ['/digital-marketing', '/ai-technology']
const FIELDS = ['name', 'email', 'phone', 'company', 'subject', 'message']

const field = (html, name) => {
  const match = html.match(new RegExp(`<div class="form-field[^"]*"><label for="f-${name}">([\\s\\S]*?)</label>(<(?:input|textarea)[^>]*>)`))
  assert.ok(match, `${name} is on the form`)
  return { label: match[1], control: match[2] }
}

test('the ad landings are the quick-form pages', () => {
  assert.deepEqual(SERVICE_PAGES.filter((p) => p.quick).map((p) => p.path), LANDINGS)
})

test('quick form: name, email, phone and company required; subject and message optional', () => {
  assert.deepEqual(REQUIRED_QUICK, ['name', 'email', 'phone', 'company'])
  for (const lang of ['es', 'en']) {
    const messages = translations[lang].contactForm
    for (const name of FIELDS) {
      const expected = REQUIRED_QUICK.includes(name) ? messages.err_required : null
      assert.equal(fieldError(name, '   ', { quick: true, messages }), expected, `${lang} ${name}`)
    }
  }
})

test('the other pages keep their own required fields', () => {
  assert.deepEqual(REQUIRED, ['name', 'email', 'subject', 'message'])
  const messages = translations.es.contactForm
  assert.equal(fieldError('company', '', { messages }), null)
  assert.equal(fieldError('phone', '', { messages }), null)
  assert.equal(fieldError('phone', '123456', { messages }), null, 'six digits are still enough outside the landings')
})

test('quick form: the phone needs at least 9 digits', () => {
  const messages = translations.es.contactForm
  const check = (value) => fieldError('phone', value, { quick: true, messages })
  for (const short of ['6123', '61234567', '+34 6123', '612-34-56']) {
    assert.equal(check(short), messages.err_phone_min, short)
  }
  for (const ok of ['612345678', '612 345 678', '+34 612 345 678', '0034612345678', '+44 20 7946 0958']) {
    assert.equal(check(ok), null, ok)
  }
  assert.equal(check('1'.repeat(21)), messages.err_phone, 'too long is still wrong')
})

test('both languages have the 9-digit message', () => {
  assert.equal(translations.es.contactForm.err_phone_min, 'El teléfono debe tener al menos 9 dígitos.')
  assert.equal(translations.en.contactForm.err_phone_min, 'The phone number needs at least 9 digits.')
})

test('the built landings mark exactly the four required fields with *', () => {
  for (const path of LANDINGS) {
    const html = form(page(path.slice(1)))
    for (const name of FIELDS) {
      const { label, control } = field(html, name)
      if (REQUIRED_QUICK.includes(name)) {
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
  for (const path of [...LANDINGS, '/contact']) {
    const html = form(page(path.slice(1)))
    const trap = html.match(/<div class="form-trap" aria-hidden="true"><label for="f-company_url">Company URL<\/label>(<input[^>]*>)<\/div>/)
    assert.ok(trap, `${path}: trap is inside the aria-hidden wrapper`)
    assert.match(trap[1], /tabindex="-1"/)
    assert.match(trap[1], /value=""/)
    assert.doesNotMatch(trap[1], /required/)
  }
})

test('/contact keeps subject and message required and company optional', () => {
  const html = form(page('contact'))
  assert.match(field(html, 'subject').control, /\srequired=""/)
  assert.match(field(html, 'message').control, /\srequired=""/)
  assert.doesNotMatch(field(html, 'company').control, /\srequired=""/)
})
