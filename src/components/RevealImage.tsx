import { useLayoutEffect, useRef } from 'react'
import { gsap, reducedMotion } from '../lib/gsapSetup'

interface Props {
  src: string
  alt: string
  caption?: string
  captionRight?: boolean
  className?: string
  /** ScrollSmoother parallax speed, e.g. 0.95 (slower) or 1.06 (faster) */
  speed?: number
}

/** Image that reveals with a curtain wipe + de-zoom when scrolled into view. */
export default function RevealImage({ src, alt, caption, captionRight, className = '', speed }: Props) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const fig = ref.current
    if (!fig || reducedMotion()) return
    const wrap = fig.querySelector('.reveal')
    const img = fig.querySelector('img')
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: fig, start: 'top 86%', once: true } })
        .fromTo(wrap, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.25, ease: 'power3.inOut' })
        .fromTo(img, { scale: 1.22 }, { scale: 1, duration: 1.6, ease: 'power3.out' }, 0)
    })
    return () => ctx.revert()
  }, [])

  return (
    <figure className={`fig ${className}`} ref={ref} {...(speed ? { 'data-speed': speed } : {})}>
      <div className="reveal">
        <img src={src} alt={alt} loading="lazy" />
      </div>
      {caption && <figcaption className={captionRight ? 'right' : ''}>{caption}</figcaption>}
    </figure>
  )
}
