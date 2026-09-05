import SplitHeading from './SplitHeading'
import { CONTACT, TEXTS } from '../data/content'

export default function Cierre() {
  return (
    <footer className="cierre">
      <div>
        <SplitHeading as="p" className="quote">
          {TEXTS.quoteBarragan}
        </SplitHeading>
        <cite>— Luis Barragán</cite>
      </div>
      <div className="who">
        <p className="name">{CONTACT.name}</p>
        <p className="contact-label">Contáctame</p>
        <p className="contact">
          {CONTACT.phone} ·{' '}
          <a href={`mailto:${CONTACT.email}`} style={{ color: 'inherit' }}>
            {CONTACT.email}
          </a>
          {/* nbsp: el punto final no se baja solo a otra línea en móvil */}
          {'\u00a0·'}
        </p>
      </div>
    </footer>
  )
}
