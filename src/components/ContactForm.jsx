import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { SendIcon } from './icons'
import { hasConsent } from '../lib/consent'
import { contentNameFor } from '../lib/contentName.js'
import { ATTRIBUTION_PARAMS, attributionNow } from '../lib/landing.js'
import { track } from '../lib/pixel'
import { newEventId } from '../landing/shared/attribution.js'
import { cleanPhone } from '../landing/shared/fields.js'
import { fieldError, REQUIRED } from '../lib/contactFields.js'
import { sendLead } from '../landing/shared/submit.js'

const EMPTY = { name: '', email: '', phone: '', company: '', subject: '', message: '' }

// Under this, a send is a bot; the CRM drops it too. Same as the landings.
const MIN_FILL_MS = 3000

const cookie = (name) => {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
  return match ? decodeURIComponent(match[1]) : undefined
}

export default function ContactForm({ servicio = 'otro' }) {
  const navigate = useNavigate()
  const { t, lang, to } = useLang()
  const f = t.contactForm

  const [values, setValues] = useState(EMPTY)
  const [agreed, setAgreed] = useState(false)
  const [trap, setTrap] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  // When the form appeared and an id for this visit's send (a double click
  // counts once in the CRM). Client only.
  const opened = useRef(null)

  useEffect(() => {
    opened.current = { at: Date.now(), id: newEventId() }
  }, [])

  const errorFor = (name, value = values[name], consent = agreed) => {
    if (name === 'consent') return consent ? null : f.err_consent
    return fieldError(name, value, f)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    // Only re-check a field that is already showing an error, so typing never
    // raises one mid-word.
    setErrors((previous) => (previous[name] ? { ...previous, [name]: errorFor(name, value) } : previous))
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    setErrors((previous) => ({ ...previous, [name]: errorFor(name, value) }))
  }

  const handleConsent = (event) => {
    setAgreed(event.target.checked)
    setErrors((previous) => (previous.consent ? { ...previous, consent: errorFor('consent', null, event.target.checked) } : previous))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const found = {}
    for (const name of [...Object.keys(EMPTY), 'consent']) {
      const message = errorFor(name)
      if (message) found[name] = message
    }
    setErrors(found)
    if (Object.keys(found).length > 0) {
      // The first field with an error, by name and in this form: the error
      // classes are not on the page yet (they arrive with the next render).
      const first = Object.keys(found)[0]
      event.currentTarget.querySelector(`[name="${first}"]`)?.focus()
      return
    }

    // Bots fill the hidden field or send faster than a person can type: they
    // see the thank-you page and nothing is sent.
    if (trap || !opened.current || Date.now() - opened.current.at < MIN_FILL_MS) {
      navigate(to('/thank-you'))
      return
    }

    // The campaign details of the URL the visitor landed on, even if they
    // have moved to another page since (src/lib/landing.js). In memory only.
    const attribution = attributionNow()
    const subject = values.subject.trim()
    const message = values.message.trim()
    const lead = {
      nombre: values.name.trim(),
      email: values.email.trim(),
      telefono: cleanPhone(values.phone) || undefined,
      empresa: values.company.trim() || undefined,
      // The form does not ask which service; the CRM needs one. A service
      // page sends its own (src/services.js), elsewhere it is 'otro'. The
      // subject has no field of its own there, so it opens the message. Both
      // are optional: when they are empty there is no message at all (the
      // CRM accepts `mensaje` missing).
      servicio,
      mensaje: [subject && `${f.subject}: ${subject}`, message].filter(Boolean).join('\n\n') || undefined,
      consentimiento: true,
      consentimiento_texto: `${f.consent} ${f.privacyLink} ${f.consentEnd}`,
      formulario: 'web-contacto',
      abierto_en: opened.current.at,
      id_envio: opened.current.id,
      idioma: lang,
      pagina: window.location.href,
      referrer: document.referrer || undefined,
      ...Object.fromEntries(ATTRIBUTION_PARAMS.map((name) => [name, attribution[name]])),
      // Only there if the visitor accepted cookies (the Meta Pixel sets them).
      fbc: cookie('_fbc'),
      fbp: cookie('_fbp'),
      web: '',
    }

    setLoading(true)
    setSubmitError(null)
    try {
      // With Meta consent, /api/lead also sends this Lead to the Conversions
      // API once the CRM has taken it (server/lead.js), with id_envio as the
      // event_id; the Pixel's Lead below carries the same id, so Meta keeps one.
      const metaConsent = hasConsent()
      const delivered = await sendLead(lead, { metaConsent })
      // Only after the server said OK: a refused or failed send throws above.
      if (delivered) {
        track('Lead', { content_name: contentNameFor(window.location.pathname) }, { eventId: lead.id_envio })
      }
      navigate(to('/thank-you'))
    } catch {
      setSubmitError(f.err_generic)
    } finally {
      setLoading(false)
    }
  }

  const fieldProps = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: errors[name],
    placeholder: f[`ph_${name}`],
  })

  return (
    <form className="form-grid" onSubmit={handleSubmit} noValidate>
      <Field label={f.name} type="text" autoComplete="name" required={REQUIRED.includes('name')} {...fieldProps('name')} />
      <Field label={f.email} type="email" autoComplete="email" inputMode="email" required={REQUIRED.includes('email')} {...fieldProps('email')} />
      <Field label={f.phone} type="tel" autoComplete="tel" inputMode="tel" required={REQUIRED.includes('phone')} {...fieldProps('phone')} />
      <Field label={f.company} type="text" autoComplete="organization" required={REQUIRED.includes('company')} {...fieldProps('company')} />
      <Field label={f.subject} type="text" full required={REQUIRED.includes('subject')} {...fieldProps('subject')} />
      <Field label={f.message} textarea full required={REQUIRED.includes('message')} {...fieldProps('message')} />

      {/* Invisible to people and assistive tech; bots fill it in. */}
      <div className="form-trap" aria-hidden="true">
        <label htmlFor="f-company_url">Company URL</label>
        <input id="f-company_url" name="company_url" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
      </div>

      <div className={errors.consent ? 'form-consent has-error' : 'form-consent'}>
        <input id="f-consent" name="consent" type="checkbox" checked={agreed} onChange={handleConsent} />
        <label htmlFor="f-consent">
          {f.consent}{' '}
          <Link to={to('/privacy-policy')}>{f.privacyLink}</Link>{' '}
          {f.consentEnd}
        </label>
        <span className="field-error" role="alert">{errors.consent}</span>
      </div>

      <div className="form-submit">
        {submitError && <p className="field-error" role="alert" style={{ marginBottom: '0.75rem' }}>{submitError}</p>}
        <button className="btn btn-gold" type="submit" disabled={loading}>
          <span>{f.send}</span>
          <SendIcon />
        </button>
      </div>
    </form>
  )
}

function Field({ label, name, error, full, required, textarea, ...rest }) {
  const id = `f-${name}`
  const className = ['form-field', full && 'full', error && 'has-error'].filter(Boolean).join(' ')
  const control = { id, name, required, 'aria-invalid': error ? true : undefined, ...rest }

  return (
    <div className={className}>
      <label htmlFor={id}>
        <span>{label}</span>
        {required && <span className="req" aria-hidden="true"> *</span>}
      </label>
      {textarea
        ? <textarea {...control} className={error ? 'invalid' : undefined} />
        : <input {...control} className={error ? 'invalid' : undefined} />}
      <span className="field-error" role="alert">{error}</span>
    </div>
  )
}
