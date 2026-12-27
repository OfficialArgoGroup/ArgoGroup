import { useEffect, useRef } from 'react'
import { useLang } from '../context/LangContext'
import AnchorLink from './AnchorLink'
import { ArrowIcon } from './icons'

/**
 * Ensayo (prueba/estilo-editorial): el hero editorial, todo centrado. El
 * lema de marca en grande (no se traduce, y no es el H1); una raya dorada
 * del ancho del lema con Group ARGO en medio; la frase de qué es ARGO; el H1
 * en mayúsculas pequeñas, y el botón principal.
 *
 * Sin ondas, partículas, cifras, ciudades ni botón secundario. Las cifras siguen en
 * i18n.js: la versión Markdown de la home las usa (src/content/markdown.js).
 */
export default function Hero() {
  const { t } = useLang()
  const heroRef = useRef(null)

  useScrollAway(heroRef)

  return (
    <header className="hero hero-editorial" ref={heroRef}>
      <div className="container hero-content">
        <p className="hero-motto hero-in" style={{ '--hero-delay': '0ms' }}>
          {t.hero.motto.split(' ').map((word) => (
            <span key={word}>{word} </span>
          ))}
        </p>

        {/* Group ARGO dentro de la raya dorada: las dos mitades de la raya son
            ::before y ::after (editorial.css). */}
        <p className="hero-brand hero-in" style={{ '--hero-delay': '150ms' }}>Group {t.hero.headline}</p>
        <p className="hero-lede hero-in" style={{ '--hero-delay': '280ms' }}>{t.hero.sub}</p>

        {/* El H1 de la página (para Google). El lema de arriba es solo visual. */}
        <h1 className="hero-h1 hero-in" style={{ '--hero-delay': '360ms' }}>{t.hero.sub2}</h1>

        <div className="hero-cta hero-in" style={{ '--hero-delay': '440ms' }}>
          <AnchorLink id="contact" className="btn btn-gold">
            <span>{t.cta.button}</span>
            <ArrowIcon />
          </AnchorLink>
        </div>
      </div>
    </header>
  )
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * As the page leaves the hero, its content sinks back and fades: --hero-scroll
 * runs 0 -> 1 over the hero's height and argo.css turns it into the motion.
 */
function useScrollAway(heroRef) {
  useEffect(() => {
    const hero = heroRef.current
    if (!hero || prefersReducedMotion()) return

    let frame = null
    const update = () => {
      frame = null
      const progress = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight))
      hero.style.setProperty('--hero-scroll', progress.toFixed(3))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [heroRef])
}
