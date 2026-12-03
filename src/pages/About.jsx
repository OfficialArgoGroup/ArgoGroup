import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import Reveal from '../components/Reveal'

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

          <div className="team">
            {a.team.map((person, index) => (
              <Reveal as="figure" className="team-member" delay={150 + index * 110} key={person.name}>
                <img
                  src={`/team/${person.photo}-960.webp`}
                  srcSet={`/team/${person.photo}-480.webp 480w, /team/${person.photo}-960.webp 960w`}
                  sizes="(max-width: 860px) 40vh, 17rem"
                  width="960"
                  height="1200"
                  alt={person.alt}
                  decoding="async"
                />
                <figcaption>{person.name} — {person.role}</figcaption>
              </Reveal>
            ))}
          </div>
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
      </div>
    </main>
  )
}
