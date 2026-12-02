import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../i18n'

const LangContext = createContext()

// Spanish is the site's default; the ES/EN toggle in the menu switches it.
const DEFAULT_LANG = 'es'

// Only an explicit choice on the toggle is stored. Until 2026-12 the site
// stored its default (then English) on every visit under 'argo-lang', so that
// key says nothing about what the visitor wanted and is no longer read.
const STORAGE_KEY = 'argo-lang-choice'

/**
 * `initialLang`: the language of the first render. It must match the
 * prerendered HTML being hydrated (Spanish); the markdown mirror renders the
 * page bodies in English (entry-server.jsx, renderPageBody).
 */
export function LangProvider({ children, initialLang = DEFAULT_LANG }) {
  // The first render always uses initialLang, so the client agrees with the
  // prerendered HTML. A stored choice is applied just after hydration.
  const [lang, setLangState] = useState(initialLang)

  // Applying the stored choice is exactly the case the rule warns about, and
  // exactly the case it cannot cover: reading storage during render would make
  // the client disagree with the prerendered HTML it hydrates.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved && translations[saved]) setLangState(saved)
    } catch {
      // Storage blocked: the default it is.
    }
  }, [])

  // The toggle: switch, and remember the choice for the next visit.
  const setLang = (next) => {
    if (!translations[next]) return
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Nothing to do; the choice just will not survive the visit.
    }
  }

  const t = translations[lang]
  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
