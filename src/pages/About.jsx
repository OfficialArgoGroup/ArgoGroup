import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import Reveal from '../components/Reveal'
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
          <h2>{t.cta.title}</h2>
          <p>{t.cta.sub}</p>
          <Link className="btn btn-gold" to={to('/contact')}>{t.cta.button}</Link>
        </Reveal>
      </div>
    </main>
  )
}
