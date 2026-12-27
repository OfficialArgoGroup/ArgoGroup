import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import AnchorLink from './AnchorLink'
import { MENU } from '../sections.js'
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from './icons'
import { site } from '../site.js'
import { ArgoSymbol } from './Logo'
import Reveal from './Reveal'

const LINKS = MENU.filter(({ footer }) => footer)

/** Two rows: logo, links and contact; then the small print (stacked and centred on phones). */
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

          <nav className="footer-links" aria-label={t.footer.navLabel}>
            {LINKS.map(({ key, page, section }) => (section
              ? <AnchorLink key={key} id={section} page={page}>{t.nav[key]}</AnchorLink>
              : <Link key={key} to={to(page)}>{t.nav[key]}</Link>))}
            <Link to={to('/contact')}>{t.nav.contact}</Link>
          </nav>

          <div className="footer-contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <div className="footer-social">
              <a href={site.sameAs[0]} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
              <a href={site.sameAs[1]} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <WhatsAppIcon />
              </a>
            </div>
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
