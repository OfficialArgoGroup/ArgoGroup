import { useLang } from '../context/LangContext'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

/**
 * «How we operate»: the four steps side by side (stacked on phones, see
 * .method-list in argo.css). The homepage shows the general steps; a service
 * page passes its own, and its own heading (`heading`: { title, accent }).
 */
export default function Methodology({ items, heading }) {
  const { t } = useLang()
  const steps = items ?? t.methodology.items
  const { title, accent } = heading ?? t.methodology

  return (
    <section className="section method" id="how-we-operate">
      <div className="container">
        <SectionTitle
          center
          eyebrow={t.methodology.eyebrow}
          title={title}
          accent={accent}
        />

        <div className="method-list">
          {steps.map((item, index) => (
            <Reveal className="method-item" key={item.number} delay={index * 110}>
              <div className="method-num" aria-hidden="true">{item.number}</div>
              <div className="method-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
