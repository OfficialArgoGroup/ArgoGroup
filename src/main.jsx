import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './styles/fonts.css'
import './index.css'
import './styles/argo.css'
// Trial: the cream theme, active with <html data-theme="cream"> (index.html).
import './styles/cream.css'
// Ensayo: estilo editorial (tipografía y forma, mismos colores). Quitar para volver.
import './styles/editorial.css'
import App from './App.jsx'
import { captureLanding } from './lib/landing.js'

// The campaign details of the URL the visitor landed on (src/lib/landing.js),
// read before the router can change the address.
captureLanding()

const app = (
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>
)

const container = document.getElementById('root')

// Production builds ship prerendered markup (scripts/prerender.mjs) so crawlers
// and no-JS clients get the full page; `vite dev` serves an empty shell.
if (container.firstElementChild) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
