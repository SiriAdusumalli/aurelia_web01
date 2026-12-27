import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, useSpring } from 'framer-motion'
import Scene from '../art/Scene.jsx'
import Reveal from '../components/Reveal.jsx'

const DAY = {
  Morning: 'Coffee on the loggia, then a six-minute walk to the school gate through the garden court.',
  Afternoon: 'Lawns for the children, a lap pool for you, and the market hall close enough to shop for one meal at a time.',
  Evening: 'Lamps come up along the river walk. Dinner outside, and no reason to drive anywhere.',
}
export default function Living() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const l = useTransform(p, [0, 1], ['-18%', '12%'])
  const r = useTransform(p, [0, 1], ['22%', '-16%'])
  const tilt = useTransform(p, [0, 1], [-18, 16])
  const [time, setTime] = useState('Morning')
  return (
    <section id="living" className="living">
      <div className="joy" ref={ref}>
        <h2 aria-label="The joy of every day life">
          <motion.span style={{ x: l }}>THE JOY</motion.span>
          <motion.span style={{ x: r }}>OF EVERY</motion.span>
          <motion.span style={{ x: l }}>DAY LIFE</motion.span>
        </h2>
        <motion.div className="joy-card" style={{ rotate: tilt }}>
          <AnimatePresence initial={false}>
            <motion.div key={time} initial={{ clipPath: 'circle(0% at 50% 100%)' }} animate={{ clipPath: 'circle(130% at 50% 100%)' }} exit={{ opacity: 0.99 }} transition={{ duration: 1 }}>
              <Scene time={time} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <svg className="rings" viewBox="-200 -200 400 400" aria-hidden="true">
          {[0, 1, 2].map((i) => <ellipse key={i} rx={185 - i * 9} ry={62 + i * 8} style={{ animationDelay: -i * 2.3 + 's' }} />)}
        </svg>
      </div>
      <div className="day">
        <div className="tabs" role="tablist" aria-label="Time of day">
          {Object.keys(DAY).map((t) => (
            <button key={t} role="tab" aria-selected={t === time} onClick={() => setTime(t)}>
              {t === time && <motion.i layoutId="tab" transition={{ type: 'spring', damping: 26, stiffness: 260 }} />}<span>{t}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={time} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}>{DAY[time]}</motion.p>
        </AnimatePresence>
        <Reveal className="statement small" lines={['Schools, gardens, markets', 'and the river, all within', 'ten minutes of your door.']} />
      </div>
    </section>
  )
}
