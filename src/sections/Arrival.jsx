import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Arcade from '../art/Arcade.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Arrival() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const r = useTransform(p, [0, 0.75], [0, 1])
  // An arched doorway that widens until it becomes the whole screen.
  const clip = useTransform(r, (v) => {
    const w = 22 + v * 110, top = 58 - v * 90
    return `inset(${top}% ${50 - w / 2}% 0% ${50 - w / 2}% round ${Math.max(0, 50 * (1 - v * v))}vw ${Math.max(0, 50 * (1 - v * v))}vw 0 0)`
  })
  const scale = useTransform(p, [0, 1], [1.35, 1])
  const title = useTransform(p, [0.02, 0.22], [1, 0])
  return (
    <>
      <section id="arrival" ref={ref} className="arrival">
        <div className="arrival-sticky">
          <motion.h2 style={{ opacity: title }}>Every return is<br />an arrival</motion.h2>
          <motion.div className="arrival-img" style={{ clipPath: clip }}><motion.div style={{ scale }}><Arcade /></motion.div></motion.div>
        </div>
      </section>
      <section className="arrival-text">
        <Reveal className="statement" lines={['Arches sized for grandeur,', 'lamps tuned to candle warmth,', 'and a concierge who knows', 'your name by the second day.']} />
      </section>
    </>
  )
}
