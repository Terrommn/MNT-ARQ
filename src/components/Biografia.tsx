import SplitHeading from './SplitHeading'
import RevealImage from './RevealImage'
import { BIO, CONTACT } from '../data/content'
import planoPB from '../assets/bio/plano-pb.webp'
import planoPA from '../assets/bio/plano-pa.webp'

export default function Biografia() {
  return (
    <section className="section" id="biografia">
      <SplitHeading as="h2" className="h-big">
        Biografía
      </SplitHeading>

      <p className="bio-contact">
        {CONTACT.phone} · {CONTACT.email} ·
      </p>

      <div className="bio-grid">
        <div className="bio-cols">
          <div>
            <div className="group">
              <h4>Hard Skills:</h4>
              <ul>
                {BIO.hardSkills.map((s) => (
                  <li key={s}>• {s}</li>
                ))}
              </ul>
            </div>
            <div className="group">
              <h4>Soft Skills:</h4>
              <ul>
                {BIO.softSkills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <div className="group">
              <h4>Intereses:</h4>
              <ul>
                {BIO.intereses.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="group">
              <h4>Language skills:</h4>
              <ul>
                {BIO.idiomas.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="bio-planos">
          <RevealImage src={planoPB} alt="Planta baja" caption="PB" speed={0.96} />
          <RevealImage src={planoPA} alt="Planta alta" caption="PA" speed={1.04} />
        </div>
      </div>
    </section>
  )
}
