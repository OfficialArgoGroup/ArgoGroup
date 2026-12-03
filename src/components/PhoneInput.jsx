import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { countryName, detectCountry, dialCode, examplePhone, flagOf, searchCountries } from '../lib/phone.js'

/**
 * Phone / WhatsApp with a country code: a button with the flag and the code
 * that opens a searchable list of every country, then the number itself. Used
 * by every form on the site (ContactForm.jsx, the /growth and /systems
 * LeadForm.jsx); the logic lives in src/lib/phone.js.
 *
 * Controlled: `value` is what the visitor typed (the national number),
 * `country` the ISO code selected. A number pasted or typed with its own
 * prefix ("+44 7911…", "0034…") moves the selector to that country and keeps
 * only the national number in the field.
 *
 * labels: { country, search, none } in the page's language.
 * inputClassName / buttonClassName: each form's own field styles.
 * Styles: PhoneInput.css, pulled into each page's own stylesheet (src/main.jsx,
 * growth.css, systems.css) so the landings keep a single inlined one.
 */
export default function PhoneInput({
  id,
  name,
  value,
  onChange,
  country,
  onCountryChange,
  lang = 'es',
  labels,
  inputClassName,
  buttonClassName,
  invalid,
  describedBy,
  required,
  onFocus,
  onBlur,
  ...rest
}) {
  const listId = useId()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const wrapper = useRef(null)
  const button = useRef(null)
  const number = useRef(null)
  const search = useRef(null)
  const list = useRef(null)

  const results = useMemo(() => (open ? searchCountries(query, lang) : []), [open, query, lang])
  const selectedName = countryName(country, lang)

  // Opening: the search box gets the focus and the list starts on the
  // selected country.
  useEffect(() => {
    if (!open) return
    search.current?.focus({ preventScroll: true })
    // On a phone the list opens under the field, where the keyboard or the
    // cookie banner may cover it: bring the field up when the list would not fit.
    const menu = wrapper.current?.querySelector('.phone-menu')
    const visible = window.visualViewport?.height ?? window.innerHeight
    if (menu && menu.getBoundingClientRect().bottom > visible) {
      wrapper.current.scrollIntoView({ block: 'start', behavior: 'smooth' })
    }
    const close = (event) => {
      if (!wrapper.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  // Keeps the highlighted country in view, scrolling the list only (never
  // the page): centred when the list opens, just enough while the arrows move.
  const centre = useRef(false)
  useEffect(() => {
    const box = list.current
    const option = box?.querySelector('[data-active="true"]')
    if (!open || !option) return
    const top = option.offsetTop
    const bottom = top + option.offsetHeight
    if (centre.current) box.scrollTop = top - (box.clientHeight - option.offsetHeight) / 2
    else if (top < box.scrollTop) box.scrollTop = top
    else if (bottom > box.scrollTop + box.clientHeight) box.scrollTop = bottom - box.clientHeight
    centre.current = false
  }, [open, active, results])

  const toggle = () => {
    if (open) {
      setOpen(false)
      return
    }
    onFocus?.()
    setQuery('')
    setActive(Math.max(0, searchCountries('', lang).findIndex((item) => item.code === country)))
    centre.current = true
    setOpen(true)
  }

  const choose = (code) => {
    onCountryChange(code)
    setOpen(false)
    requestAnimationFrame(() => number.current?.focus())
  }

  const onSearch = (event) => {
    setQuery(event.target.value)
    setActive(0)
  }

  const onSearchKey = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActive((current) => Math.min(Math.max(current + step, 0), Math.max(results.length - 1, 0)))
    } else if (event.key === 'Enter') {
      // Never submits the form from the search box.
      event.preventDefault()
      if (results[active]) choose(results[active].code)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      button.current?.focus()
    } else if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  const onNumber = (event) => {
    const text = event.target.value
    const found = detectCountry(text, country)
    if (found) {
      if (found.country !== country) onCountryChange(found.country)
      onChange(found.national)
    } else {
      onChange(text)
    }
  }

  const optionId = (code) => `${listId}-${code}`

  return (
    <div className="phone" ref={wrapper} data-open={open ? 'true' : undefined}>
      <button
        ref={button}
        type="button"
        className={['phone-country', buttonClassName].filter(Boolean).join(' ')}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${labels.country}: ${selectedName} (${dialCode(country)})`}
        onClick={toggle}
      >
        <span className="phone-flag" aria-hidden="true">{flagOf(country)}</span>
        <span className="phone-dial" aria-hidden="true">{dialCode(country)}</span>
        <svg className="phone-chevron" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true" focusable="false">
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <input
        ref={number}
        id={id}
        name={name}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        className={inputClassName}
        value={value}
        onChange={onNumber}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder={examplePhone(country)}
        required={required}
        aria-required={required ? 'true' : undefined}
        aria-invalid={invalid ? 'true' : undefined}
        aria-describedby={describedBy}
        {...rest}
      />

      {open && (
        <div className="phone-menu">
          <input
            ref={search}
            type="search"
            className="phone-search"
            value={query}
            onChange={onSearch}
            onKeyDown={onSearchKey}
            placeholder={labels.search}
            aria-label={labels.search}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={results[active] ? optionId(results[active].code) : undefined}
            autoComplete="off"
            enterKeyHint="done"
          />
          <ul className="phone-list" id={listId} role="listbox" aria-label={labels.country} ref={list}>
            {results.map((item, index) => (
              <li
                key={item.code}
                id={optionId(item.code)}
                role="option"
                aria-selected={item.code === country}
                data-active={index === active ? 'true' : undefined}
                // mousedown keeps the focus in the search box until the choice is made.
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(item.code)}
                onMouseMove={() => setActive(index)}
              >
                <span className="phone-flag" aria-hidden="true">{item.flag}</span>
                <span className="phone-name">{item.name}</span>
                <span className="phone-code">{item.dial}</span>
              </li>
            ))}
            {results.length === 0 && <li className="phone-none" role="presentation">{labels.none}</li>}
          </ul>
        </div>
      )}
    </div>
  )
}
