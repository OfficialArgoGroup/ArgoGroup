import { createContext, useContext, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { translations } from '../i18n'
import { localizedPath, splitLang } from '../site.js'

const LangContext = createContext()

// The language comes from the address: Spanish at the original paths (/,
// /about…), the site's default, and English under /en/ (/en/, /en/about…).
// The ES/EN toggle takes the visitor to the same page in the other language
// and remembers the choice: on a later visit, the stored choice moves them to
// their language after hydration. Search engines have no stored choice, so
// each address is always indexed in its own language.
const STORAGE_KEY = 'argo-lang-choice'

/**
 * Must sit inside the router. `initialLang` forces a language regardless of
 * the address: only the markdown mirror uses it (entry-server.jsx,
 * renderPageBody), to render the page bodies in English.
 */
export function LangProvider({ children, initialLang }) {
  const { pathname, search, hash } = useLocation()
  const navigate = useNavigate()
  const { lang: urlLang, path } = splitLang(pathname)
  const lang = initialLang || urlLang

  // A stored choice, applied just after hydration so the first render agrees
  // with the prerendered HTML of the address.
  useEffect(() => {
    if (initialLang) return
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved && translations[saved] && saved !== urlLang) {
        navigate(localizedPath(path, saved) + search + hash, { replace: true })
      }
    } catch {
      // Storage blocked: the address decides.
    }
    // Only on arrival: after that, every link keeps the visitor's language.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // The toggle: the same page in the other language, and remember the choice.
  const setLang = (next) => {
    if (!translations[next]) return
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Nothing to do; the choice just will not survive the visit.
    }
    if (next !== urlLang) navigate(localizedPath(path, next) + search + hash)
  }

  /** A path of the site ('/about', '/#faq') in the current language. */
  const to = (target) => {
    const [base, fragment] = String(target).split('#')
    const localized = localizedPath(base || '/', lang)
    return fragment === undefined ? localized : `${localized}#${fragment}`
  }

  const t = translations[lang]
  return (
    <LangContext.Provider value={{ lang, setLang, t, path, to }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
