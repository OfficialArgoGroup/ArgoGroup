import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import TeamPhotos from '../components/TeamPhotos'

export default function About() {
  const { t, to } = useLang()
  const a = t.about

  return (
    <main id="main" className="page">
      <div className="container">
        <Reveal className="section-head center">
          <h1 className="section-title">{a.title}</h1>
          <p className="section-sub">{a.sub}</p>
        </Reveal>

        {/* The intro and, beside it, the team: one figure per person in
            a.team, so a second photo only needs a second entry. */}
        <div className="about-lead">
          <div className="about-intro">
            {a.intro.map((paragraph, index) => (
              <Reveal as="p" delay={index * 90} key={paragraph}>{paragraph}</Reveal>
            ))}
          </div>

          <TeamPhotos />
        </div>

        {/* Same card treatment as the Why ARGO grid. */}
        <div className="about-cards">
          {a.sections.map((section, index) => (
            <Reveal className="why-card" delay={index * 110} key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.desc}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="about-cta">
          <h2>{a.ctaTitle}</h2>
          <p>{a.ctaSub}</p>
          <Link className="btn btn-gold" to={to('/contact')}>{a.cta}</Link>
        </Reveal>

        <Work work={a.work} />
      </div>
    </main>
  )
}

/** The projects. What is not in src/i18n.js yet shows as pending. */
function Work({ work }) {
  const { title, pending, labels, items } = work

  return (
    <section className="work" id="work">
      <SectionTitle center title={title} />
      <div className="work-grid">
        {items.map((item, index) => (
          <Reveal as="article" className="work-item" delay={index * 110} key={index}>
            {item.image
              ? <img className="work-image" src={item.image} alt={item.alt ?? ''} loading="lazy" decoding="async" />
              : <div className="work-image">{pending}</div>}
            <h3><span className="sr-only">{labels.client}: </span>{item.client ?? pending}</h3>
            <dl>
              <dt>{labels.sector}</dt>
              <dd>{item.sector ?? pending}</dd>
              <dt>{labels.done}</dt>
              <dd>{item.done ?? pending}</dd>
            </dl>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
