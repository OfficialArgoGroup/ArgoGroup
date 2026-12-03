// What the main site's contact form (src/components/ContactForm.jsx) asks
// for and how it checks each field. Plain JS, so the tests can use it without
// rendering React.

import { cleanPhone } from '../landing/shared/fields.js'

// Required fields, in the order the form reads. Kept in step with the field
// list published to agents in src/content/markdown.js.
export const REQUIRED = ['name', 'email', 'subject', 'message']

// The ad landings (/digital-marketing, /ai-technology: `quick` in
// src/services.js): name, email, phone/WhatsApp and company are required;
// subject and message are optional there.
export const REQUIRED_QUICK = ['name', 'email', 'phone', 'company']

// Digits a phone needs, the country code included ("612 345 678" is 9).
export const MIN_PHONE_DIGITS = 6
export const MIN_PHONE_DIGITS_QUICK = 9
const MAX_PHONE_DIGITS = 20

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const requiredFields = (quick) => (quick ? REQUIRED_QUICK : REQUIRED)

/**
 * The error message for one field, or null when it is fine. `messages` is
 * t.contactForm (src/i18n.js).
 */
export function fieldError(name, value, { quick = false, messages }) {
  const text = typeof value === 'string' ? value.trim() : ''
  if (requiredFields(quick).includes(name) && !text) return messages.err_required
  if (name === 'email' && text && !EMAIL.test(text)) return messages.err_email
  if (name === 'phone' && text) {
    const digits = cleanPhone(text).replace('+', '').length
    if (quick && digits < MIN_PHONE_DIGITS_QUICK) return messages.err_phone_min
    if (digits < MIN_PHONE_DIGITS || digits > MAX_PHONE_DIGITS) return messages.err_phone
  }
  return null
}
