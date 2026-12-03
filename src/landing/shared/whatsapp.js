// The WhatsApp field of the landings (/growth, /systems): the number checked
// against the country selected beside it (src/lib/phone.js), with the
// landing's own messages (copy.added in each copy.js).

import { countryFor, phoneProblem, withCountry } from '../../lib/phone.js'

/** The error for the WhatsApp number, or null. `added` is copy.added. */
export function whatsappError(value, country, added, lang = 'en') {
  const checked = countryFor(value, country)
  switch (phoneProblem(value, checked)) {
    case 'required': return added.errWhatsapp
    case 'too_short': return withCountry(added.errWhatsappShort, checked, lang)
    case 'too_long': return withCountry(added.errWhatsappLong, checked, lang)
    case 'invalid': return added.errWhatsappInvalid
    default: return null
  }
}
