// The phone field with a country code (src/lib/phone.js, PhoneInput.jsx) on
// every form: the country list, the default, numbers pasted with a prefix,
// the length per country, E.164, and the built pages. Requires a build.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'

import {
  countryList, defaultCountry, detectCountry, dialCode, examplePhone, flagOf,
  phoneProblem, searchCountries, toE164, withCountry,
} from '../src/lib/phone.js'
import { whatsappError } from '../src/landing/shared/whatsapp.js'
import { form as growthForm } from '../src/landing/growth/copy.js'
import { form as systemsForm } from '../src/landing/systems/copy.js'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (...parts) => readFileSync(join(ROOT, ...parts), 'utf8')

test('every country is there, with its flag, code and name in the page language', () => {
  const es = countryList('es')
  assert.ok(es.length >= 240, `${es.length} countries`)
  const spain = es.find((c) => c.code === 'ES')
  assert.deepEqual([spain.name, spain.dial, spain.flag], ['España', '+34', '🇪🇸'])
  assert.equal(countryList('en').find((c) => c.code === 'US').name, 'United States')
  assert.equal(dialCode('US'), '+1')
  assert.equal(flagOf('MX'), '🇲🇽')
  // Sorted by name in the page's language.
  const names = es.map((c) => c.name)
  assert.deepEqual(names, [...names].sort(new Intl.Collator('es').compare))
})

test('the search finds a country by name in Spanish or English, ISO code or dial code', () => {
  const codes = (query, lang = 'es') => searchCountries(query, lang).map((c) => c.code)
  assert.deepEqual(codes('alemania'), ['DE'])
  assert.deepEqual(codes('Germany'), ['DE'])
  assert.deepEqual(codes('espana'), ['ES'], 'without the accent')
  assert.deepEqual(codes('+34'), ['ES'])
  assert.deepEqual(codes('0034'), ['ES'])
  assert.ok(codes('+1').includes('US') && codes('+1').includes('CA'))
  assert.ok(!codes('1').includes('UY'), '"1" is +1, not +598')
  assert.deepEqual(codes('zzzz'), [])
  assert.equal(codes('').length, countryList('es').length)
})

test('the selector starts on +34, or +1 for a browser in English or a visitor in the US', () => {
  assert.equal(defaultCountry({ languages: ['es-ES', 'en'] }), 'ES')
  assert.equal(defaultCountry({ languages: ['ca'] }), 'ES')
  assert.equal(defaultCountry({ languages: ['en-US'] }), 'US')
  assert.equal(defaultCountry({ languages: ['en-GB'] }), 'US')
  assert.equal(defaultCountry({ languages: ['en'] }), 'US')
  assert.equal(defaultCountry({ languages: ['es-ES'], geoCountry: 'US' }), 'US')
  assert.equal(defaultCountry({ languages: ['es-ES'], geoCountry: 'MX' }), 'ES')
  assert.equal(defaultCountry({}), 'ES')
})

test('a number pasted with + or 00 moves the selector to its country', () => {
  assert.deepEqual(detectCountry('+34 612 345 678', 'US'), { country: 'ES', national: '612345678' })
  assert.deepEqual(detectCountry('0034612345678', 'US'), { country: 'ES', national: '612345678' })
  assert.deepEqual(detectCountry('+1 305 555 1234', 'ES'), { country: 'US', national: '3055551234' })
  assert.deepEqual(detectCountry('+52 55 1234 5678', 'ES'), { country: 'MX', national: '5512345678' })
  // Codes shared by several countries: the one selected stays if it shares it, else the main one.
  assert.equal(detectCountry('+447700900123', 'ES').country, 'GB')
  assert.equal(detectCountry('+447700900123', 'JE').country, 'JE')
  // Not a number yet, or no prefix: leave the field as typed.
  assert.equal(detectCountry('+3', 'ES'), null)
  assert.equal(detectCountry('+346', 'ES'), null)
  assert.equal(detectCountry('612345678', 'ES'), null)
})

test('the length is checked per country', () => {
  assert.equal(phoneProblem('', 'ES'), 'required')
  assert.equal(phoneProblem('612345678', 'ES'), null)
  assert.equal(phoneProblem('61234567', 'ES'), 'too_short')
  assert.equal(phoneProblem('6123456789', 'ES'), 'too_long')
  assert.equal(phoneProblem('3055551234', 'US'), null)
  assert.equal(phoneProblem('305555123', 'US'), 'too_short')
  assert.equal(phoneProblem('30555512345', 'US'), 'too_long')
  assert.equal(phoneProblem('07911 123456', 'GB'), null, 'the national 0 is allowed')
  assert.equal(phoneProblem('612-ABC', 'ES'), 'invalid')
})

test('the number always leaves the form in E.164', () => {
  assert.equal(toE164('612 34 56 78', 'ES'), '+34612345678')
  assert.equal(toE164('(305) 555-1234', 'US'), '+13055551234')
  assert.equal(toE164('07911 123456', 'GB'), '+447911123456')
  assert.equal(toE164('+34 612 345 678', 'US'), '+34612345678')
  assert.equal(toE164('0034 612 345 678', 'US'), '+34612345678')
  assert.equal(toE164('61234567', 'ES'), '', 'never a number that failed the check')
})

test('placeholders follow the country', () => {
  assert.equal(examplePhone('ES'), '612 34 56 78')
  assert.equal(examplePhone('US'), '(201) 555-0123')
})

test('the landings have their WhatsApp messages and selector labels', () => {
  for (const [name, form] of [['growth', growthForm], ['systems', systemsForm]]) {
    const added = form.added
    for (const key of ['errWhatsapp', 'errWhatsappShort', 'errWhatsappLong', 'errWhatsappInvalid', 'whatsappCountry', 'whatsappSearch', 'whatsappNone']) {
      assert.ok(added[key], `${name}: ${key}`)
    }
    assert.equal(whatsappError('', 'ES', added), added.errWhatsapp)
    assert.equal(whatsappError('61234567', 'ES', added), 'This number is too short for Spain (+34).')
    assert.equal(whatsappError('612345678', 'ES', added), null)
    assert.equal(whatsappError('612345678', 'US', added), 'This number is too short for United States (+1).')
  }
  assert.equal(withCountry('{country}', 'ES', 'es'), 'España (+34)')
})

test('every form uses the country selector and sends E.164', () => {
  for (const file of [['src', 'components', 'ContactForm.jsx'], ['src', 'landing', 'growth', 'LeadForm.jsx'], ['src', 'landing', 'systems', 'LeadForm.jsx']]) {
    const source = read(...file)
    assert.match(source, /<PhoneInput/, file.join('/'))
    assert.match(source, /usePhoneCountry\(\)/, file.join('/'))
  }
  assert.match(read('src', 'components', 'ContactForm.jsx'), /telefono: toE164\(values\.phone, country\)/)
  assert.match(read('src', 'landing', 'shared', 'crm.js'), /telefono: toE164\(values\.whatsapp, phoneCountry\)/)
  assert.doesNotMatch(read('server', 'lead.js'), /SPAIN_PREFIX|\[6-9\]\\d\{8\}/, 'the automatic +34 rule is gone')
})

test('the built pages show the selector on +34, with a label and a listbox popup', () => {
  const pages = {
    '/': 'index.html', '/contact': 'contact.html', '/digital-marketing': 'digital-marketing.html',
    '/ai-technology': 'ai-technology.html', '/creative-brand': 'creative-brand.html',
    '/growth': 'growth.html', '/systems': 'systems.html',
  }
  for (const [path, file] of Object.entries(pages)) {
    const html = read('dist', file)
    const phone = html.match(/<div class="phone">([\s\S]*?)<\/div>/)
    assert.ok(phone, `${path}: the phone field has the selector`)
    assert.match(phone[1], /<button type="button" class="phone-country[^"]*" aria-haspopup="listbox" aria-expanded="false" aria-label="[^"]+: [^"]+ \(\+34\)"/, path)
    assert.match(phone[1], /<span class="phone-dial" aria-hidden="true">\+34<\/span>/, path)
    assert.match(phone[1], /<input id="f-(phone|whatsapp)"[^>]*type="tel"[^>]*aria-required="true"/, path)
  }
})
