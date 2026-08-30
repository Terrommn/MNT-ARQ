import SplitHeading from './SplitHeading'
import RevealImage from './RevealImage'
import { TEXTS } from '../data/content'
import seccion from '../assets/arroyo/seccion.webp'
import anfiteatro from '../assets/arroyo/anfiteatro.webp'
import foto1 from '../assets/arroyo/foto-1.webp'
import foto2 from '../assets/arroyo/foto-2.webp'
import foto3 from '../assets/arroyo/foto-3.webp'
import foto4 from '../assets/arroyo/foto-4.webp'
import collagePuente from '../assets/arroyo/collage-puente.webp'
import mural from '../assets/arroyo/mural.webp'
import collageParque from '../assets/arroyo/collage-parque.webp'

export default function ArroyoRenace() {
  return (
    <section className="section" id="el-arroyo-renace">
      <SplitHeading as="h2" className="h-big">
        El Arroyo Renace
      </SplitHeading>
      <p className="lead" style={{ marginTop: 24 }}>
        {TEXTS.arroyoIntro}
      </p>

      <RevealImage
        src={seccion}
        alt="Sección urbana del arroyo con flora y fauna"
        className="full-img"
        caption={TEXTS.arroyoAnalisis}
      />

      <div className="block">
        <SplitHeading as="h3" className="h-statement" >
          Regenerar el espacio urbano
        </SplitHeading>
        <div className="arroyo-collage full-img">
          <div className="col offset">
            <RevealImage src={anfiteatro} alt="Anfiteatro junto al arroyo" />
            <RevealImage src={foto1} alt="Arroyo Vivo, vegetación" />
            <RevealImage src={foto2} alt="Arroyo Vivo y la colonia" />
          </div>
          <RevealImage src={foto3} alt="El Arroyo Vivo entre árboles" speed={0.96} />
          <div className="col offset">
            <RevealImage src={foto4} alt="Cauce del arroyo" />
            <RevealImage src={collagePuente} alt="Propuesta de sendero elevado" />
          </div>
        </div>
        <SplitHeading as="p" className="h-med quote-right">
          Y crear una comunidad conectada al Arroyo Vivo
        </SplitHeading>
      </div>

      <div className="block grid-2">
        <div>
          <SplitHeading as="h3" className="h-statement">
            Espacios públicos + aprendizaje
          </SplitHeading>
          <RevealImage src={collageParque} alt="Collage: parque de aprendizaje junto al arroyo" className="full-img" />
        </div>
        <div>
          <RevealImage src={mural} alt="Collage: mural y canal recuperado" caption="uso de AI" captionRight speed={1.04} />
          <SplitHeading as="p" className="h-med" delay={0.1}>
            <strong>Relación niños–arroyo</strong>: conocerlo y aprender a cuidarlo
          </SplitHeading>
        </div>
      </div>
    </section>
  )
}
