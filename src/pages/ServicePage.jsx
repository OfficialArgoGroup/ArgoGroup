import { useLang } from '../context/LangContext'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import Methodology from '../components/Methodology'
import ContactCard from '../components/ContactCard'
import { SERVICE_PAGES } from '../services.js'

/**
 * A service's own page (/digital-marketing, /ai-technology, /creative-brand):
 * its strategy and what it includes, then its own steps (Methodology), then the
 * site's contact form, sent with the service as `servicio`.
 */
export default function ServicePage({ index }) {
  const { t } = useLang()
  const service = t.services.items[index]
  const page = SERVICE_PAGES[index]
  const c = t.homeContact

  return (
    <main id="main">
      <section className="page services service-page">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{t.services.eyebrow}</span>
            <h1 className="section-title">{service.title}</h1>
          </Reveal>

          <p className="service-intro">{service.subtitle}</p>
          <StrategyAndGroups service={service} />
        </div>
      </section>

      <Methodology items={service.method} heading={service.methodTitle} />

      <section className="section contact" id="contact">
        <div className="container">
          <ContactCard eyebrow={c.eyebrow} title={c.title} accent={c.accent} sub={c.sub} servicio={page.crm} />
        </div>
      </section>
    </main>
  )
}

/** The strategy, then the service's groups side by side with equal weight. */
function StrategyAndGroups({ service }) {
  const { strategy, groups } = service

  return (
    <>
      <div className="service-strategy">
        <SectionTitle title={strategy.title} accent={strategy.accent} sub={strategy.text} />
      </div>
      <div className="service-groups">
        {groups.map((group) => (
          <Reveal as="section" className="feature-card" key={group.title}>
            <h2>{group.title}</h2>
            {group.intro && <p>{group.intro}</p>}
            <ul>
              {group.items.map((item) => (
                <li key={item.name}><strong>{item.name}:</strong> {item.desc}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </>
  )
}
