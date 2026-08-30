import { useLayoutEffect, useRef } from 'react'
import { gsap, reducedMotion } from '../lib/gsapSetup'
import SplitHeading from './SplitHeading'
import RevealImage from './RevealImage'
import { TEXTS } from '../data/content'
import elevacion from '../assets/tulum/elevacion.webp'
import matPiedra from '../assets/tulum/mat-piedra.webp'
import matMadera from '../assets/tulum/mat-madera.webp'
import matPiedraMaya from '../assets/tulum/mat-piedra-maya.webp'
import matSelva from '../assets/tulum/mat-selva.webp'
import intRecamara from '../assets/tulum/int-recamara.webp'
import intSala from '../assets/tulum/int-sala.webp'
import intCocina from '../assets/tulum/int-cocina.webp'
import intBano from '../assets/tulum/int-bano.webp'

const MATERIALS = [
  { src: matPiedra, alt: 'Piedra local' },
  { src: matSelva, alt: 'Selva de Tulum' },
  { src: matMadera, alt: 'Madera tropical' },
  { src: matPiedraMaya, alt: 'Piedra maya' },
]

export default function CasaTulum() {
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.materials .mat', {
        scale: 0,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'back.out(1.6)',
        scrollTrigger: { trigger: '.materials', start: 'top 82%', once: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section" id="casa-tulum" ref={rootRef}>
      <div className="grid-2">
        <div>
          <SplitHeading as="h2" className="h-big">
            Casa Tulum
          </SplitHeading>
          <p className="lead" style={{ marginTop: 24 }}>
            {TEXTS.tulumIntro}
          </p>
        </div>
        <div className="valign">
          <SplitHeading as="p" className="tulum-label">
            Casa tropical sostenible
          </SplitHeading>
        </div>
      </div>

      <div className="block grid-2">
        <div className="valign">
          <div className="materials">
            {MATERIALS.map((m) => (
              <div className="mat" key={m.alt}>
                <img src={m.src} alt={m.alt} loading="lazy" />
              </div>
            ))}
          </div>
          <p className="caption" style={{ textAlign: 'center', maxWidth: 380, margin: '18px auto 0', textTransform: 'uppercase', fontWeight: 600 }}>
            {TEXTS.tulumMateriales}
          </p>
        </div>
        <RevealImage src={elevacion} alt="Casa Tulum, elevación frontal" caption="Elevación frontal" captionRight />
      </div>

      <div className="block">
        <SplitHeading as="h3" className="h-big">
          Sustentabilidad
          <br />+ Diseño
        </SplitHeading>
        <p className="lead" style={{ marginTop: 20, textTransform: 'uppercase' }}>
          {TEXTS.tulumSustentabilidad}
        </p>
        <div className="interiors">
          <RevealImage src={intBano} alt="Baño con piedra natural" speed={1.05} />
          <RevealImage src={intRecamara} alt="Recámara con luz natural" />
          <RevealImage src={intSala} alt="Sala de doble altura" />
          <RevealImage src={intCocina} alt="Cocina con madera local" />
        </div>
      </div>
    </section>
  )
}
