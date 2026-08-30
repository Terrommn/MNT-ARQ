import { createElement, useLayoutEffect, useRef, type ReactNode } from 'react'
import { gsap, SplitText, reducedMotion } from '../lib/gsapSetup'

interface Props {
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  children: ReactNode
  /** delay (s) added to the scroll-triggered reveal */
  delay?: number
}

/** Heading that reveals line by line (masked) when scrolled into view. */
export default function SplitHeading({ as = 'h2', className = '', children, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || reducedMotion()) return
    const ctx = gsap.context(() => {
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.1,
            ease: 'power4.out',
            stagger: 0.09,
            delay,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }),
      })
    })
    return () => ctx.revert()
  }, [delay])

  return createElement(as, { ref, className: `${className} split-mask-fix` }, children)
}
