import { useLayoutEffect, useState } from 'react'
import { gsap, ScrollTrigger, ScrollSmoother, reducedMotion, isTouch } from './lib/gsapSetup'
import { NAV_SECTIONS } from './data/content'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Biografia from './components/Biografia'
import HabitarElBorde from './components/HabitarElBorde'
import EntreOndas from './components/EntreOndas'
import CasaTulum from './components/CasaTulum'
import ArroyoRenace from './components/ArroyoRenace'
import CasaHabitacional from './components/CasaHabitacional'
import CabanaPino from './components/CabanaPino'
import Cierre from './components/Cierre'

export default function App() {
  const [active, setActive] = useState('')

  useLayoutEffect(() => {
    // En táctil el scroll sintético de ScrollSmoother se traba (iOS Safari); usamos scroll nativo.
    const smoother =
      reducedMotion() || isTouch()
        ? null
        : ScrollSmoother.create({
          wrapper: '#smooth-wrapper',
          content: '#smooth-content',
          smooth: 1.2,
          effects: true,
        })

    const triggers = NAV_SECTIONS.map(({ id }) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top 45%',
        end: 'bottom 45%',
        onToggle: (self) => {
          if (self.isActive) setActive(id)
        },
      }),
    )

    // refresh once images have loaded so trigger positions stay exact
    // (debounced: decenas de imágenes lazy cargando en cadena disparaban un refresh por cada una)
    const refresh = gsap.delayedCall(0.2, () => ScrollTrigger.refresh()).pause()
    const imgs = gsap.utils.toArray<HTMLImageElement>('#smooth-content img')
    const onLoad = () => refresh.restart(true)
    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener('load', onLoad, { once: true })
    })

    return () => {
      triggers.forEach((t) => t.kill())
      smoother?.kill()
      refresh.kill()
      imgs.forEach((img) => img.removeEventListener('load', onLoad))
    }
  }, [])

  return (
    <>
      <Nav active={active} />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Hero />
          <Biografia />
          <HabitarElBorde />
          <EntreOndas />
          <CasaTulum />
          <ArroyoRenace />
          <CasaHabitacional />
          <CabanaPino />
          <Cierre />
        </div>
      </div>
    </>
  )
}
