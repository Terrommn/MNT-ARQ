import { useLayoutEffect, useRef } from 'react'
import { gsap, SplitText, reducedMotion } from '../lib/gsapSetup'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || reducedMotion()) return
    const ctx = gsap.context(() => {
      const title = el.querySelector('.hero-title')
      SplitText.create(title, {
        type: 'chars,words,lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap
            .timeline({ defaults: { ease: 'power4.out' } })
            .from('.hero-kicker', { y: -20, autoAlpha: 0, duration: 0.8 }, 0.15)
            .from(self.chars, { yPercent: 120, duration: 1.2, stagger: 0.035 }, 0.3)
            .fromTo('.hero-line', { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut' }, 1)
            .from('.hero-scroll', { autoAlpha: 0, duration: 0.8 }, 1.4),
      })

      // fade + drift the whole hero as you scroll past it
      gsap.fromTo(
        el.children,
        { yPercent: 0, autoAlpha: 1 },
        {
          yPercent: -12,
          autoAlpha: 0,
          stagger: 0.02,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom 25%', scrub: true },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <header className="hero" ref={ref}>
      <p className="hero-kicker">Portafolio</p>
      <h1 className="hero-title">
        Marysela
        <br />
        Garcia
      </h1>
      <div className="hero-line" />
      <p className="hero-scroll">Scroll ↓</p>
    </header>
  )
}
