import { useLayoutEffect, useRef } from 'react'
import { gsap, SplitText, reducedMotion, isTouch } from '../lib/gsapSetup'
import SplitHeading from './SplitHeading'
import RevealImage from './RevealImage'
import { TEXTS } from '../data/content'
import boceto1 from '../assets/borde/boceto-1.webp'
import boceto2 from '../assets/borde/boceto-2.webp'
import boceto3 from '../assets/borde/boceto-3.webp'
import boceto4 from '../assets/borde/boceto-4.webp'
import bocetoEjes from '../assets/borde/boceto-ejes.webp'
import bocetoLinea from '../assets/borde/boceto-linea.webp'
import bocetoParque from '../assets/borde/boceto-parque.webp'
import maquetaPanoramica from '../assets/borde/maqueta-panoramica.webp'
import maquetaCalle from '../assets/borde/maqueta-calle.webp'
import corteLongitudinal from '../assets/borde/corte-longitudinal.webp'
import corteTransversal from '../assets/borde/corte-transversal.webp'
import maquetaAerea from '../assets/borde/maqueta-aerea.webp'

const SKETCHES = [boceto1, boceto2, boceto3, boceto4]

export default function HabitarElBorde() {
  const rootRef = useRef<HTMLElement>(null)
  const manifestoRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || reducedMotion()) return
    const ctx = gsap.context(() => {
      // dashed red BORDE lines draw themselves across the sketches
      gsap.utils.toArray<HTMLElement>('.borde-line').forEach((line, i) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            delay: i * 0.15,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: line.parentElement, start: 'top 80%', once: true },
          },
        )
      })

      // manifesto: words light up as you scrub through
      const manifesto = manifestoRef.current
      if (manifesto) {
        const quote = manifesto.querySelector<HTMLElement>('.h-statement')
        const split = SplitText.create(quote, { type: 'words', wordsClass: 'word' })
        gsap.to(split.words, {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: isTouch()
            ? // móvil: sin pin (se sentía "trabado"); las palabras se encienden mientras la frase cruza la pantalla
              { trigger: quote, start: 'top 85%', end: 'bottom 45%', scrub: 0.4 }
            : { trigger: manifesto, start: 'top top', end: '+=140%', pin: true, scrub: 0.4 },
        })
      }
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section" id="habitar-el-borde" ref={rootRef} style={{ paddingBottom: 0 }}>
      <SplitHeading as="h2" className="h-big">
        Habitar el Borde
      </SplitHeading>
      <p className="lead" style={{ marginTop: 24 }}>
        {TEXTS.habitarIntro}
      </p>

      <div className="borde-sketches">
        {SKETCHES.map((src, i) => (
          <div className="borde-sketch" key={src}>
            <RevealImage src={src} alt={`Boceto de borde ${i + 1}`} />
            <span className="borde-line" />
            <span className="borde-label">BORDE</span>
          </div>
        ))}
      </div>

      <SplitHeading as="p" className="h-med quote-right">
        "1 elemento en común en todos los diseños, <strong>el borde</strong>".
      </SplitHeading>

      <div className="block grid-2">
        <div>
          <SplitHeading as="h3" className="h-big">
            Proyecto en el borde
          </SplitHeading>
          <RevealImage src={bocetoEjes} alt="Boceto de ejes con edificios preexistentes" className="full-img" />
          <RevealImage src={bocetoLinea} alt="Boceto del borde" className="full-img" />
        </div>
        <div>
          <p>
            <span className="chip">Bocetos iniciales</span>
          </p>
          <p className="lead" style={{ marginTop: 18 }}>
            {TEXTS.habitarBocetos}
          </p>
          <RevealImage src={bocetoParque} alt="Boceto inicial del parque" className="full-img" speed={0.95} />
        </div>
      </div>

      <RevealImage src={maquetaPanoramica} alt="Maqueta del centro cultural, vista panorámica" className="full-img" />

      <div className="block grid-2">
        <div className="valign">
          <SplitHeading as="h3" className="h-med">
            Centro Cultural
            <br />
            Ambiental Ribereño
          </SplitHeading>
          <p className="lead" style={{ marginTop: 20 }}>
            {TEXTS.centroCultural}
          </p>
        </div>
        <RevealImage src={maquetaCalle} alt="Maqueta, recorrido hacia el Arroyo Vivo" speed={1.04} />
      </div>

      <div className="block">
        <RevealImage
          src={corteLongitudinal}
          alt="Corte longitudinal de la Casa de Arte y Cultura Ambiental"
          caption="Corte Longitudinal — Casa de Arte y Cultura Ambiental"
          captionRight
        />
      </div>

      <div className="block grid-2">
        <div className="valign">
          <SplitHeading as="h3" className="h-med">
            Habitando el Borde
          </SplitHeading>
          <p className="lead" style={{ marginTop: 20 }}>
            {TEXTS.habitandoElBorde}
          </p>
        </div>
        <RevealImage
          src={corteTransversal}
          alt="Corte transversal de la Casa de Arte y Cultura Ambiental"
          caption="Corte Transversal — Casa de Arte y Cultura Ambiental"
          captionRight
        />
      </div>

      <div className="manifesto" ref={manifestoRef}>
        <p className="h-statement">
          Como de una idea puede llegar a ser la realidad y cambiar la realidad de alguien.
        </p>
        <RevealImage src={maquetaAerea} alt="Maqueta, vista aérea del borde" />
      </div>
    </section>
  )
}
