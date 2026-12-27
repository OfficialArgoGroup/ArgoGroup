import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { InstagramIcon, LinkedInIcon } from './icons'
import { site } from '../site.js'
import { ArgoSymbol } from './Logo'
import Reveal from './Reveal'

/** Two rows: logo and contact details; then the small print (stacked and centred on phones). */
export default function Footer({ setShowBanner }) {
  const { t, to } = useLang()

  return (
    <footer className="footer">
      <div className="container">
        <Reveal className="footer-main">
          {/* Primary logo, brandbook 01: the symbol, then GROUP over ARGO. */}
          <Link className="lockup" to={to('/')} aria-label={site.name}>
            <ArgoSymbol className="lockup-mark" />
            <span className="lockup-text">
              <span className="lockup-group">Group</span>
              <span className="lockup-argo">ARGO</span>
            </span>
          </Link>

          <a className="footer-contact" href={`mailto:${site.email}`}>
            <span className="footer-label">Email</span>
            <span>{site.email}</span>
          </a>
          <a className="footer-contact" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            <span className="footer-label">WhatsApp</span>
            <span>{site.telephoneDisplay}</span>
          </a>

          <div className="footer-social">
            <a href={site.sameAs[0]} target="_blank" rel="noopener noreferrer"><LinkedInIcon />LinkedIn</a>
            <a href={site.sameAs[1]} target="_blank" rel="noopener noreferrer"><InstagramIcon />Instagram</a>
          </div>
        </Reveal>

        <div className="footer-bottom">
          <p>{t.footer.copy}</p>
          <div className="footer-legal">
            <Link to={to('/privacy-policy')}>{t.footer.privacy}</Link>
            <Link to={to('/terms-of-service')}>{t.footer.terms}</Link>
            <Link to={to('/cookie-policy')}>{t.footer.cookies}</Link>
            {/* Consent is revocable: this reopens the banner. */}
            <button type="button" onClick={() => setShowBanner(true)}>{t.footer.cookieSettings}</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
