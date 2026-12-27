import { useEffect, useState, useCallback } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import Header from './components/Header.jsx'
import { CallModal, ProgressModal } from './components/Modals.jsx'
import Hero from './sections/Hero.jsx'
import Manifesto from './sections/Manifesto.jsx'
import Architecture from './sections/Architecture.jsx'
import Arrival from './sections/Arrival.jsx'
import Living from './sections/Living.jsx'
import Location from './sections/Location.jsx'
import Residences from './sections/Residences.jsx'
import Interiors from './sections/Interiors.jsx'
import Footer from './sections/Footer.jsx'

export default function App() {
  const [modal, setModal] = useState(null) // {type, note}
  const [saved, setSaved] = useState(() => { try { return JSON.parse(localStorage.getItem('aurelia-saved')) || [] } catch { return [] } })
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })

  useEffect(() => { try { localStorage.setItem('aurelia-saved', JSON.stringify(saved)) } catch {} }, [saved])
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.09 })
    window.__lenis = lenis
    let id = requestAnimationFrame(function raf(t) { lenis.raf(t); id = requestAnimationFrame(raf) })
    return () => { cancelAnimationFrame(id); lenis.destroy(); delete window.__lenis }
  }, [])
  useEffect(() => {
    const lock = !!modal
    document.documentElement.style.overflow = lock ? 'hidden' : ''
    lock ? window.__lenis?.stop() : window.__lenis?.start()
  }, [modal])

  const call = useCallback((note) => setModal({ type: 'call', note }), [])
  const toggle = (id) => setSaved((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id])

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: bar }} />
      <Header saved={saved} onCall={call} />
      <main>
        <Hero ready />
        <Manifesto />
        <Architecture />
        <Arrival />
        <Living />
        <Location />
        <Residences saved={saved} toggle={toggle} onCall={call} />
        <Interiors />
      </main>
      <Footer onCall={call} onProgress={() => setModal({ type: 'progress' })} />
      <CallModal open={modal?.type === 'call'} note={modal?.note} onClose={() => setModal(null)} />
      <ProgressModal open={modal?.type === 'progress'} onClose={() => setModal(null)} />
    </MotionConfig>
  )
}
