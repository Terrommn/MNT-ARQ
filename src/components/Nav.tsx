import { NAV_SECTIONS } from '../data/content'
import { ScrollSmoother, gsap } from '../lib/gsapSetup'

interface Props {
  active: string
}

export default function Nav({ active }: Props) {
  const go = (id: string) => {
    const smoother = ScrollSmoother.get()
    const target = `#${id}`
    if (smoother) {
      smoother.scrollTo(target, true, 'top top')
      // lazy images loading mid-flight can shift the layout; settle with a second pass
      window.setTimeout(() => smoother.scrollTo(target, true, 'top top'), 1000)
    } else {
      gsap.to(window, { scrollTo: target, duration: 1, ease: 'power3.inOut' })
    }
  }

  return (
    <nav className="nav" aria-label="Secciones">
      {NAV_SECTIONS.map((s) => (
        <button
          key={s.id}
          className={active === s.id ? 'active' : ''}
          onClick={() => go(s.id)}
        >
          {s.label}
        </button>
      ))}
    </nav>
  )
}
