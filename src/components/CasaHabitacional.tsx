import SplitHeading from './SplitHeading'
import RevealImage from './RevealImage'
import { TEXTS } from '../data/content'
import fachada from '../assets/habitacional/fachada.webp'
import planos from '../assets/habitacional/planos.webp'
import noche1 from '../assets/habitacional/noche-1.webp'
import noche2 from '../assets/habitacional/noche-2.webp'
import isometrico from '../assets/habitacional/isometrico.webp'

export default function CasaHabitacional() {
  return (
    <section className="section" id="casa-habitacional">
      <SplitHeading as="h2" className="h-giant">
        Arte + Vivienda
      </SplitHeading>
      <p className="caption">456m</p>

      <div className="grid-2 full-img">
        <div className="valign">
          <RevealImage src={fachada} alt="Fachada de la casa habitacional" />
        </div>
        <RevealImage src={planos} alt="Plantas arquitectónicas PB y PA" caption="PB · PA" captionRight speed={0.97} />
      </div>

      <div className="block grid-2">
        <div>
          <RevealImage src={isometrico} alt="Isométrico de la casa" caption="isométrico" />
          <div className="valign" style={{ marginTop: 'clamp(28px, 5vh, 64px)' }}>
            <SplitHeading as="h3" className="h-big">
              Hogar
            </SplitHeading>
            <p className="lead" style={{ marginTop: 20 }}>
              {TEXTS.hogar}
            </p>
          </div>
        </div>
        <div>
          <RevealImage src={noche1} alt="Render nocturno, fachada con celosía de madera" />
          <RevealImage src={noche2} alt="Render nocturno, vista de esquina" className="full-img" speed={1.04} />
        </div>
      </div>
    </section>
  )
}
