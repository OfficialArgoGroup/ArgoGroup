import { useLang } from '../context/LangContext'
import Reveal from './Reveal'

/**
 * Ensayo (prueba/estilo-editorial): las fotos del equipo, una figura por
 * persona de t.about.team, con su pie «Nombre — Cargo». La usan Nosotros y
 * el bloque «¿Por qué ARGO?» de la home. `sizes` dice qué ancho ocupa cada
 * foto en esa página, para que el navegador elija la de 480 o la de 960 px;
 * `lazy`, que la foto no se cargue hasta acercarse (para la home).
 */
export default function TeamPhotos({ className = '', sizes = '(max-width: 860px) 40vh, 17rem', lazy = false }) {
  const { t } = useLang()

  return (
    <div className={`team ${className}`.trim()}>
      {t.about.team.map((person, index) => (
        <Reveal as="figure" className="team-member" delay={150 + index * 110} key={person.name}>
          <img
            src={`/team/${person.photo}-960.webp`}
            srcSet={`/team/${person.photo}-480.webp 480w, /team/${person.photo}-960.webp 960w`}
            sizes={sizes}
            width="960"
            height="1200"
            alt={person.alt}
            loading={lazy ? 'lazy' : undefined}
            decoding="async"
          />
          <figcaption>{person.name} — {person.role}</figcaption>
        </Reveal>
      ))}
    </div>
  )
}
