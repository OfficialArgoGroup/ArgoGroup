import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import AnchorLink from './AnchorLink'
import { InstagramIcon, LinkedInIcon } from './icons'
import { ArgoSymbol } from './Logo'
import { site } from '../site.js'
import { MENU } from '../sections.js'

export default function Navbar() {
  const { t, lang, setLang, path: pathname } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [visibleSection, setVisibleSection] = useState(null)

  // The section on screen, if the menu links to it; otherwise the page itself.
  const active = (MENU.find(({ page, section }) => section && page === pathname && section === visibleSection)
    ?? MENU.find(({ page, section }) => !section && page === pathname))?.key

  // Solid background once the page has moved off the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(document.documentElement.scrollTop > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Follow the sections of this page that the menu links to.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          setVisibleSection((current) => (isIntersecting ? target.id : current === target.id ? null : current))
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    for (const { page, section } of MENU) {
      const el = section && page === pathname && document.getElementById(section)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [pathname])

  const closeMenu = () => setMenuOpen(false)

  // With the mobile menu open, Escape closes it and puts the focus back on the
  // button that opened it, so a keyboard user does not lose their place.
  const burgerRef = useRef(null)
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      burgerRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <nav className={scrolled ? 'nav scrolled' : 'nav'} id="nav" aria-label={site.name}>
        <div className="container nav-inner">
          <Brand onClick={closeMenu} />

          <div className="nav-links">
            <MenuLinks active={active} />
          </div>

          <div className="nav-actions">
            <a className="social-btn" href={site.sameAs[0]} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a className="social-btn" href={site.sameAs[1]} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <LangToggle lang={lang} setLang={setLang} />
            <AnchorLink id="contact" className="btn btn-gold" local>
              {t.nav.cta}
            </AnchorLink>
            <button
              ref={burgerRef}
              className="nav-burger"
              aria-label={t.nav.cta}
              aria-expanded={menuOpen}
              aria-controls="mobileMenu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      <div className={menuOpen ? 'mobile-menu open' : 'mobile-menu'} id="mobileMenu">
        <MenuLinks active={active} onNavigate={closeMenu} />
        <div className="mobile-menu-footer">
          <LangToggle lang={lang} setLang={setLang} />
          <AnchorLink id="contact" className="btn btn-gold" onNavigate={closeMenu} local>{t.nav.cta}</AnchorLink>
        </div>
      </div>
    </>
  )
}

/**
 * The menu's links (src/sections.js). `active` is the key of the one to
 * underline, if any.
 */
function MenuLinks({ active, onNavigate }) {
  const { t, to } = useLang()

  return MENU.map(({ key, page, section }) => {
    const props = {
      className: active === key ? 'nav-link active' : 'nav-link',
      'aria-current': active === key ? (section ? 'location' : 'page') : undefined,
    }
    return section ? (
      <AnchorLink key={key} id={section} page={page} onNavigate={onNavigate} {...props}>{t.nav[key]}</AnchorLink>
    ) : (
      <Link key={key} to={to(page)} onClick={onNavigate} {...props}>{t.nav[key]}</Link>
    )
  })
}

function Brand({ onClick }) {
  const { to } = useLang()
  return (
    <Link className="brand" to={to('/')} aria-label={site.name} onClick={onClick}>
      <ArgoSymbol className="brand-symbol" />
    </Link>
  )
}

export function LangToggle({ lang, setLang }) {
  return (
    <div className="lang-toggle" role="group" aria-label="Language">
      {['es', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          className={lang === code ? 'active' : undefined}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
