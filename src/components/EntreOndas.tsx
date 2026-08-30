import { useLayoutEffect, useRef } from 'react'
import { gsap, reducedMotion } from '../lib/gsapSetup'
import SplitHeading from './SplitHeading'
import RevealImage from './RevealImage'
import { TEXTS } from '../data/content'
import planoConjunto from '../assets/ondas/plano-conjunto.webp'
import actual1 from '../assets/ondas/actual-1.webp'
import actual2 from '../assets/ondas/actual-2.webp'
import plantaBaja from '../assets/ondas/planta-baja.webp'
import maquetas from '../assets/ondas/maquetas.webp'

/** Hand-drawn brain-wave squiggles: calm → alert, drawn on scroll. */
function Waves() {
  const ref = useRef<SVGSVGElement>(null)

  useLayoutEffect(() => {
    const svg = ref.current
    if (!svg || reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        svg.querySelectorAll('path'),
        { drawSVG: '0%' },
        {
          drawSVG: '100%',
          duration: 1.6,
          stagger: 0.18,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: svg, start: 'top 82%', once: true },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <svg ref={ref} className="waves-svg" viewBox="0 0 520 190" aria-hidden="true">
      <path d="M10 30 Q 55 8 100 30 T 190 30 T 280 30" />
      <path d="M10 70 Q 40 40 70 70 T 130 70 Q 145 45 160 70 T 220 74 Q 250 50 280 70" />
      <path d="M10 125 q 8 -40 16 0 q 8 38 16 0 q 8 -44 16 0 q 8 40 16 0 q 8 -30 16 0 q 8 34 16 0 q 8 -42 16 0 q 8 38 16 0 q 8 -36 16 0 q 8 30 16 0 q 8 -40 16 0 q 8 36 16 0 q 8 -30 16 0" />
      <path d="M300 125 q 5 -50 10 0 q 5 46 10 0 q 5 -54 10 0 q 5 50 10 0 q 5 -40 10 0 q 5 44 10 0 q 5 -52 10 0 q 5 48 10 0 q 5 -46 10 0 q 5 40 10 0 q 5 -50 10 0 q 5 46 10 0 q 5 -40 10 0 q 5 44 10 0 q 5 -48 10 0 q 5 42 10 0 q 5 -38 10 0 q 5 40 10 0 q 5 -44 10 0 q 5 40 10 0" />
    </svg>
  )
}

export default function EntreOndas() {
  return (
    <section className="section" id="entre-ondas">
      <div className="grid-2">
        <div>
          <SplitHeading as="h2" className="h-big">
            Entre Ondas
          </SplitHeading>
          <div className="block">
            <SplitHeading as="h3" className="h-med">
              Necesidades de los alumnos de medicina
            </SplitHeading>
            <p className="lead" style={{ marginTop: 24, textTransform: 'uppercase', fontWeight: 600 }}>
              Falta de áreas de:
            </p>
            <ul className="needs-list" style={{ marginTop: 8 }}>
              {TEXTS.ondasNecesidades.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <p className="lead" style={{ marginTop: 24, textTransform: 'uppercase' }}>
              Actualmente cuenta con muchos espacios no aprovechados.
            </p>
          </div>
        </div>
        <RevealImage
          src={planoConjunto}
          alt="Proyecto final, plano conjunto"
          caption="Proyecto final, plano conjunto"
          captionRight
          speed={0.96}
        />
      </div>

      <div className="block">
        <SplitHeading as="h3" className="h-giant">
          Actualmente
        </SplitHeading>
        <p className="lead" style={{ marginTop: 20 }}>
          {TEXTS.ondasActualmente}
        </p>
        <div className="grid-2 full-img">
          <RevealImage src={actual1} alt="Terraza actual con kioscos" />
          <RevealImage src={actual2} alt="Fachada actual del edificio" speed={1.04} />
        </div>
      </div>

      <div className="block grid-2">
        <div>
          <SplitHeading as="h3" className="h-big">
            Ondas Cerebrales
          </SplitHeading>
          <Waves />
          <p className="lead">{TEXTS.ondasCerebrales}</p>
          <SplitHeading as="p" className="h-med" delay={0.1}>
            Las ondas se reflejan a través del diseño arquitectónico de los espacios.
          </SplitHeading>
        </div>
        <RevealImage src={plantaBaja} alt="Planta baja del proyecto" caption="Planta baja" captionRight speed={0.95} />
      </div>

      <div className="block grid-2">
        <div className="valign">
          <SplitHeading as="h3" className="h-statement">
            La intersección entre la <strong>ciencia</strong>, el <strong>cuerpo</strong> y la <strong>mente</strong>
          </SplitHeading>
        </div>
        <RevealImage src={maquetas} alt="Maquetas del pabellón de ondas" />
      </div>
    </section>
  )
}
