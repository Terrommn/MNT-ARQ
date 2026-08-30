import SplitHeading from './SplitHeading'
import RevealImage from './RevealImage'
import { TEXTS } from '../data/content'
import planoConjunto from '../assets/pino/plano-conjunto.webp'
import isometrico from '../assets/pino/isometrico.webp'
import corte from '../assets/pino/corte.webp'
import plantaPB from '../assets/pino/planta-pb.webp'
import plantaPA from '../assets/pino/planta-pa.webp'
import estructura from '../assets/pino/estructura.webp'

export default function CabanaPino() {
  return (
    <section className="section" id="cabana-pino">
      <SplitHeading as="h2" className="h-big">
        Cabaña Pino
      </SplitHeading>
      <p className="lead" style={{ marginTop: 24 }}>
        {TEXTS.pinoIntro}
      </p>

      <div className="grid-2 full-img">
        <RevealImage src={planoConjunto} alt="Plano conjunto de la cabaña" caption="Plano conjunto" />
        <div className="valign">
          <RevealImage src={isometrico} alt="Isométrico de la cabaña tipo A-frame" caption="isométrico" captionRight speed={1.03} />
        </div>
      </div>

      <div className="block grid-2">
        <div className="valign">
          <SplitHeading as="h3" className="h-statement">
            Un <strong>pino</strong> más en el bosque
          </SplitHeading>
        </div>
        <RevealImage src={corte} alt="Corte de la cabaña A-frame" />
      </div>

      <div className="block">
        <SplitHeading as="h3" className="h-big" >
          Estructura + Función
        </SplitHeading>
        <div className="grid-2 full-img">
          <div>
            <RevealImage src={plantaPB} alt="Planta baja de la cabaña" caption="PB" captionRight />
            <RevealImage src={plantaPA} alt="Planta alta de la cabaña" caption="PA" captionRight className="full-img" />
          </div>
          <div className="valign">
            <RevealImage src={estructura} alt="Render de la estructura de la cabaña" speed={0.96} />
          </div>
        </div>
      </div>
    </section>
  )
}
