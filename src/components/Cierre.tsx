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
        <p className="contact">
          {CONTACT.phone} ·{' '}
          <a href={`mailto:${CONTACT.email}`} style={{ color: 'inherit' }}>
            {CONTACT.email}
          </a>{' '}
          ·
        </p>
      </div>
    </footer>
  )
}
