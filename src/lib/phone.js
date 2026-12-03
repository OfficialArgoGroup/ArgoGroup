// The phone field with a country code, shared by every form on the site: the
// main site's contact form (src/components/ContactForm.jsx) and the /growth
// and /systems landings. The visitor picks a country and types the national
// number; the CRM and Meta always get it in E.164 ("+34612345678").
//
// Lengths per country come from Google's libphonenumber data (the "min"
// metadata of libphonenumber-js): only the lengths, not every numbering rule.

import {
  getCountries,
  getCountryCallingCode,
  getExampleNumber,
  parsePhoneNumberFromString,
  validatePhoneNumberLength,
} from 'libphonenumber-js/min'
import metadata from 'libphonenumber-js/min/metadata'
import examples from 'libphonenumber-js/mobile/examples'

export const DEFAULT_COUNTRY = 'ES'
// For visitors whose browser is in English or who are in the US.
export const ENGLISH_COUNTRY = 'US'

const CODES = getCountries()

export const isCountry = (code) => CODES.includes(code)

export const dialCode = (country) => `+${getCountryCallingCode(country)}`

/** The flag emoji of an ISO 3166-1 alpha-2 code ("ES" → 🇪🇸). */
export const flagOf = (country) => String.fromCodePoint(...[...country].map((letter) => 0x1f1a5 + letter.charCodeAt(0)))

const displayNames = {}
function nameIn(lang, country) {
  try {
    displayNames[lang] ??= new Intl.DisplayNames([lang], { type: 'region' })
    return displayNames[lang].of(country) || country
  } catch {
    return country
  }
}

/** The country's name in the page's language. */
export const countryName = (country, lang = 'es') => nameIn(lang, country)

const fold = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

const lists = {}
/**
 * Every country, sorted by name in `lang`: { code, name, dial, flag, search }.
 * `search` holds the names in Spanish and English, the ISO code and the dial
 * code, so "alemania", "germany", "de" and "+49" all find Germany.
 */
export function countryList(lang = 'es') {
  if (!lists[lang]) {
    const collator = new Intl.Collator(lang)
    lists[lang] = CODES.map((code) => {
      const name = nameIn(lang, code)
      const dial = dialCode(code)
      return {
        code,
        name,
        dial,
        flag: flagOf(code),
        search: fold([name, nameIn('es', code), nameIn('en', code), code, dial].join(' ')),
      }
    }).sort((a, b) => collator.compare(a.name, b.name))
  }
  return lists[lang]
}

/** The countries that match what the visitor typed in the selector's search box. */
export function searchCountries(query, lang = 'es') {
  const list = countryList(lang)
  const words = fold(query.trim()).replace(/^00/, '+').split(/\s+/).filter(Boolean)
  if (words.length === 0) return list
  return list.filter((country) => words.every((word) => {
    // Digits are a dial code: "+1" or "1" must not find +598.
    if (/^\+?\d+$/.test(word)) return country.dial === `+${word.replace('+', '')}`
    return country.search.includes(word)
  }))
}

/**
 * The country the selector starts on: +1 when the visitor is in the US or
 * their browser is in English, +34 otherwise. `languages` is
 * navigator.languages (or [navigator.language]); `geoCountry` the code from
 * /api/geo, when it has answered.
 */
export function defaultCountry({ languages = [], geoCountry } = {}) {
  if (String(geoCountry ?? '').toUpperCase() === 'US') return ENGLISH_COUNTRY
  const first = String(languages[0] ?? '').toLowerCase()
  return first === 'en' || first.startsWith('en-') ? ENGLISH_COUNTRY : DEFAULT_COUNTRY
}

/** A number typed with its own prefix: "+34…" or "0034…" (as "+34…"). */
const international = (text) => {
  const value = String(text ?? '').trim()
  if (value.startsWith('+')) return value
  if (value.startsWith('00')) return `+${value.slice(2)}`
  return null
}

const parse = (text, country) => {
  const withPrefix = international(text)
  return withPrefix ? parsePhoneNumberFromString(withPrefix) : parsePhoneNumberFromString(String(text ?? ''), country)
}

/**
 * A pasted or typed number that starts with + (or 00) and is long enough to
 * be one: its country and the number without the prefix, for the selector
 * and the field. Null otherwise (keep what the visitor typed).
 *
 * Several countries share some codes (+1, +44, +7…). When the number alone
 * does not say which, the one already selected stays if it shares the code;
 * else the code's main country (+1 → United States, +44 → United Kingdom).
 */
export function detectCountry(text, selected) {
  const withPrefix = international(text)
  if (!withPrefix) return null
  const number = parsePhoneNumberFromString(withPrefix)
  if (!number || !number.isPossible()) return null
  const code = number.countryCallingCode
  const sharing = metadata.country_calling_codes[code] ?? []
  const country = number.country
    ?? (sharing.includes(selected) ? selected : sharing[0])
  if (!country || !isCountry(country)) return null
  return { country, national: number.nationalNumber }
}

/**
 * What is wrong with the number for that country, or null:
 * 'required' (empty), 'too_short', 'too_long' or 'invalid'.
 */
export function phoneProblem(text, country) {
  const value = String(text ?? '').trim()
  if (!value) return 'required'
  if (/[^\d\s()+.\-/]/.test(value)) return 'invalid'
  const withPrefix = international(value)
  const problem = withPrefix
    ? validatePhoneNumberLength(withPrefix)
    : validatePhoneNumberLength(value, country)
  if (problem === 'TOO_SHORT') return 'too_short'
  if (problem === 'TOO_LONG') return 'too_long'
  if (problem) return 'invalid'
  return null
}

/** The country a number will be checked against: its own prefix wins. */
export function countryFor(text, country) {
  if (!international(text)) return country
  return detectCountry(text, country)?.country ?? country
}

/** The number in E.164 ("+34612345678"), or '' when it cannot be one. */
export function toE164(text, country) {
  if (phoneProblem(text, country)) return ''
  return parse(text, country)?.number ?? ''
}

/** "{country}" in a message → "Spain (+34)", in the page's language. */
export const withCountry = (message, country, lang = 'es') =>
  message.replace('{country}', `${countryName(country, lang)} (${dialCode(country)})`)

/** A placeholder in the country's own format ("612 34 56 78", "(201) 555-0123"). */
export function examplePhone(country) {
  try {
    return getExampleNumber(country, examples)?.formatNational() ?? ''
  } catch {
    return ''
  }
}
