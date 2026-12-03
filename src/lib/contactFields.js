// What the main site's contact form (src/components/ContactForm.jsx) asks
// for and how it checks each field. The same on every page that has it: the
// home, /contact and the service pages. Plain JS, so the tests can use it
// without rendering React.

import { countryFor, phoneProblem, withCountry } from './phone.js'

// Required fields, in the order the form reads; subject and message are
// optional. Kept in step with the field lists published to agents in
// src/content/markdown.js and with the privacy policy (section 3).
export const REQUIRED = ['name', 'email', 'phone', 'company']

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * The message for what is wrong with a phone number, or null. `messages` is
 * t.contactForm (src/i18n.js); the length is checked against the country
 * selected, or the number's own prefix if it has one.
 */
export function phoneError(value, country, messages, lang = 'es') {
  const checked = countryFor(value, country)
  switch (phoneProblem(value, checked)) {
    case 'required': return messages.err_required
    case 'too_short': return withCountry(messages.err_phone_short, checked, lang)
    case 'too_long': return withCountry(messages.err_phone_long, checked, lang)
    case 'invalid': return messages.err_phone
    default: return null
  }
}

/**
 * The error message for one field, or null when it is fine. The phone needs
 * the country selected beside it (`phone`: { country, lang }).
 */
export function fieldError(name, value, messages, phone = { country: 'ES', lang: 'es' }) {
  const text = typeof value === 'string' ? value.trim() : ''
  if (name === 'phone') return phoneError(text, phone.country, messages, phone.lang)
  if (REQUIRED.includes(name) && !text) return messages.err_required
  if (name === 'email' && text && !EMAIL.test(text)) return messages.err_email
  return null
}
