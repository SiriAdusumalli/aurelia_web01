import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import Skyline from '../art/Skyline.jsx'
import { Fronds } from '../components/Preloader.jsx'
import { go } from '../data.js'

function Letters({ word, ready, delay }) {
  return (
    <span className="word" aria-label={word}>
      {[...word].map((c, i) => (
        <span className="mask" key={i} aria-hidden="true">
          <motion.span initial={{ y: '110%' }} animate={ready ? { y: '0%' } : {}} transition={{ delay: delay + i * 0.06, duration: 1.1, ease: [0.19, 1, 0.22, 1] }}>{c}</motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const top = useTransform(p, [0, 0.8], ['68%', '0%'])
  const side = useTransform(p, [0, 0.6], ['7%', '0%'])
  const clip = useTransform([top, side], ([t, s]) => `inset(${t} ${s} 0% ${s})`)
  const fade = useTransform(p, [0.2, 0.55], [1, 0])
  const rise = useTransform(p, [0, 1], ['18%', '0%'])
  const mx = useMotionValue(0), sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const counter = useTransform(sx, (v) => -v)
  return (
    <section id="top" ref={ref} className="hero">
      <div className="hero-sticky" onPointerMove={(e) => mx.set((e.clientX / innerWidth - 0.5) * 36)}>
        <Fronds draw={false} className="fronds hero-fronds" />
        <motion.div className="hero-type" style={{ opacity: fade }}>
          <h1>
            <motion.span style={{ x: sx }} className="l1"><Letters word="GOLDEN" ready={ready} delay={0.3} /></motion.span>
            <motion.span style={{ x: counter }} className="l2"><Letters word="HOURS" ready={ready} delay={0.6} /></motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.3 }}>Aurelia is a riverside address where every evening arrives in gold, and stays.</motion.p>
        </motion.div>
        <motion.div className="sky" style={{ clipPath: clip }}>
          <div className="sun" />
          {[0, 1, 2].map((i) => <div key={i} className={'cloud c' + i} />)}
          <motion.div className="sky-city" style={{ y: rise, x: counter }}><Skyline seed={8} /></motion.div>
        </motion.div>
        <motion.div className="scroll-cue" style={{ opacity: fade }} aria-hidden="true"><i /></motion.div>
      </div>
    </section>
  )
}
