import { useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'

/**
 * Link to a section of a page (`page`, the homepage by default) from anywhere
 * on the site.
 *
 * On that page it scrolls smoothly without touching the router. From another
 * route it navigates to the page, in the current language, plus `#<id>`;
 * ScrollToTop reads the hash and scrolls there, so the link works the same
 * either way and the URL stays shareable.
 *
 * With `local`, a page that has its own section with that id scrolls to it
 * instead (the service pages' contact form, so the lead keeps its service).
 */
export default function AnchorLink({ id, page = '/', className, children, onNavigate, local = false, ...rest }) {
  const { path, to } = useLang()
  const navigate = useNavigate()

  const handleClick = (event) => {
    onNavigate?.()

    const here = path === page || (local && document.getElementById(id))
    if (!here) {
      event.preventDefault()
      navigate(to(`${page}#${id}`))
      return
    }

    const target = document.getElementById(id)
    if (!target) return

    event.preventDefault()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <a href={to(`${page}#${id}`)} className={className} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
