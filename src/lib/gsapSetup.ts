import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, ScrollSmoother, SplitText, DrawSVGPlugin)

// En iOS/Android la barra de direcciones cambia la altura del viewport al hacer scroll;
// sin esto ScrollTrigger recalcula todo en cada cambio y los pins "saltan".
ScrollTrigger.config({ ignoreMobileResize: true })

export const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Dispositivo solo-táctil (teléfono / tablet): scroll nativo, sin pins. */
export const isTouch = () => ScrollTrigger.isTouch === 1

export { gsap, ScrollTrigger, ScrollSmoother, SplitText }
