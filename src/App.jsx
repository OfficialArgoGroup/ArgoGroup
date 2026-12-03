import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import SEO from './components/SEO'
import ScrollToTop from './components/ScrollToTop'
import ScrollProgress from './components/ScrollProgress'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import CookieBanner from './components/CookieBanner'
import { LangProvider, useLang } from './context/LangContext'
import Home from './pages/Home'
import About from './pages/About'
import ContactPage from './pages/ContactPage'
import ThankYou from './pages/ThankYou'
import PrivacyPolicy from './pages/PrivacyPolicy'
import CookiePolicy from './pages/CookiePolicy'
import TermsOfService from './pages/TermsOfService'
import ServicePage from './pages/ServicePage'
import { SERVICE_PAGES } from './services.js'
import { getConsent } from './lib/consent'
import { initPixel, trackPageView } from './lib/pixel'
import { LANGS, localizedPath } from './site.js'

// Every page of the site, by its Spanish path. Each one is also served in
// English under /en/ (site.js, localizedPath).
const PAGES = [
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  ...SERVICE_PAGES.map((page, index) => ({ path: page.path, element: <ServicePage index={index} /> })),
  { path: '/contact', element: <ContactPage /> },
  { path: '/thank-you', element: <ThankYou /> },
  { path: '/privacy-policy', element: <PrivacyPolicy /> },
  { path: '/cookie-policy', element: <CookiePolicy /> },
  { path: '/terms-of-service', element: <TermsOfService /> },
]

export function AppLayout({ showBanner, setShowBanner }) {
  const location = useLocation()
  const { lang, path } = useLang()
  const isThankYou = path === '/thank-you'

  // One Meta PageView per route, with the route's own URL (src/lib/pixel.js).
  // Runs after the navigation, so the pixel reads the new address.
  useEffect(() => {
    trackPageView()
  }, [location.pathname])

  return (
    <div className="min-h-screen">
      <SEO />
      <ScrollToTop />
      <a className="skip-link" href="#main">
        {lang === 'es' ? 'Ir al contenido' : 'Skip to content'}
      </a>
      <ScrollProgress />
      {!isThankYou && <Navbar />}
      <Routes>
        {LANGS.flatMap((code) => PAGES.map((page) => (
          <Route key={`${code}${page.path}`} path={localizedPath(page.path, code)} element={page.element} />
        )))}
      </Routes>
      <Footer setShowBanner={setShowBanner} />
      <WhatsAppButton />
      <CookieBanner showBanner={showBanner} setShowBanner={setShowBanner} />
    </div>
  )
}

export default function App() {
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    // Read after hydration so the first render matches the prerendered HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!getConsent()) setShowBanner(true)
    return initPixel()
  }, [])

  return (
    <BrowserRouter>
      <LangProvider>
        <AppLayout showBanner={showBanner} setShowBanner={setShowBanner} />
      </LangProvider>
    </BrowserRouter>
  )
}
