import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { site } from '../site'
import { BigCheckIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from '../components/icons'

const external = { target: '_blank', rel: 'noopener noreferrer' }

export default function ThankYou() {
  const { t, to } = useLang()

  return (
    <main id="main" className="container thanks-page">
      <div className="success-check" aria-hidden="true"><BigCheckIcon /></div>
      <h1>{t.thankYou.headline}</h1>
      <p>{t.thankYou.sub}</p>
      <div className="thanks-actions">
        <a className="btn btn-gold" href={site.whatsapp} {...external}><WhatsAppIcon /> WhatsApp</a>
        <a className="btn btn-ghost" href={site.sameAs[1]} {...external}><InstagramIcon /> Instagram</a>
        <a className="btn btn-ghost" href={site.sameAs[0]} {...external}><LinkedInIcon /> LinkedIn</a>
      </div>
      <Link className="thanks-home" to={to('/')}>{t.thankYou.cta}</Link>
    </main>
  )
}
