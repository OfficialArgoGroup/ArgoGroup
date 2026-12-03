// What the main site's contact form (src/components/ContactForm.jsx) asks
// for and how it checks each field. The same on every page that has it: the
// home, /contact and the service pages. Plain JS, so the tests can use it
// without rendering React.

import { cleanPhone } from '../landing/shared/fields.js'

// Required fields, in the order the form reads; subject and message are
// optional. Kept in step with the field lists published to agents in
// src/content/markdown.js and with the privacy policy (section 3).
export const REQUIRED = ['name', 'email', 'phone', 'company']

// Digits a phone needs, the country code included ("612 345 678" is 9).
export const MIN_PHONE_DIGITS = 9
const MAX_PHONE_DIGITS = 20

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * The error message for one field, or null when it is fine. `messages` is
 * t.contactForm (src/i18n.js).
 */
export function fieldError(name, value, messages) {
  const text = typeof value === 'string' ? value.trim() : ''
  if (REQUIRED.includes(name) && !text) return messages.err_required
  if (name === 'email' && text && !EMAIL.test(text)) return messages.err_email
  if (name === 'phone' && text) {
    const digits = cleanPhone(text).replace('+', '').length
    if (digits < MIN_PHONE_DIGITS) return messages.err_phone_min
    if (digits > MAX_PHONE_DIGITS) return messages.err_phone
  }
  return null
}
