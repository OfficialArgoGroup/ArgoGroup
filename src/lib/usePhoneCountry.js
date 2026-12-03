import { useCallback, useEffect, useRef, useState } from 'react'
import { defaultCountry, DEFAULT_COUNTRY } from './phone.js'
import { visitorCountry } from './geoCountry.js'

/**
 * The country code a phone field starts on (src/lib/phone.js, defaultCountry):
 * +34, or +1 for a browser in English or a visitor in the US. The prerendered
 * page shows +34; the browser's language applies on load and /api/geo when it
 * answers, unless the visitor has already touched the field.
 *
 * Returns [country, setCountry, keep]: setCountry is the visitor's choice,
 * keep() stops the defaults from changing it (call it on focus).
 */
export function usePhoneCountry() {
  const [country, setCountryState] = useState(DEFAULT_COUNTRY)
  const touched = useRef(false)

  useEffect(() => {
    const languages = navigator.languages?.length ? navigator.languages : [navigator.language]
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCountryState(defaultCountry({ languages }))
    let live = true
    visitorCountry().then((geoCountry) => {
      if (live && !touched.current) setCountryState(defaultCountry({ languages, geoCountry }))
    })
    return () => { live = false }
  }, [])

  const setCountry = useCallback((code) => {
    touched.current = true
    setCountryState(code)
  }, [])
  const keep = useCallback(() => { touched.current = true }, [])

  return [country, setCountry, keep]
}
