import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useScroll, useTransform } from 'framer-motion'
import Room, { FINISHES } from '../art/Room.jsx'
import Reveal from '../components/Reveal.jsx'

function Count({ to, dec = 0, label }) {
  const ref = useRef(null), seen = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => { if (seen) { const a = animate(0, to, { duration: 2, onUpdate: setV }); return a.stop } }, [seen, to])
  return <div ref={ref} className="stat"><b>{v.toFixed(dec)}</b><span>{label}</span></div>
}

export default function Interiors() {
  const [finish, setFinish] = useState('Ivory Stone')
  const ref = useRef(null), view = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.1'] })
  const clip = useTransform(scrollYProgress, (v) => `inset(${(1 - v) * 18}% ${(1 - v) * 12}% 0% ${(1 - v) * 12}% round ${(1 - v) * 40}vw ${(1 - v) * 40}vw 0 0)`)
  const x = useMotionValue(0)
  const [limit, setLimit] = useState(0)
  useEffect(() => {
    const ro = new ResizeObserver(() => { const l = Math.max(0, (view.current.clientHeight * 2.5 - view.current.clientWidth) / 2); setLimit(l); x.set(0) })
    ro.observe(view.current); return () => ro.disconnect()
  }, [x])
  const nudge = (d) => animate(x, Math.max(-limit, Math.min(limit, x.get() + d)), { type: 'spring', damping: 30 })
  return (
    <section id="interiors" className="interiors">
      <div className="section-head dark">
        <Reveal lines={['Step inside']} />
        <p>Drag to look around the room, and try each finish.</p>
      </div>
      <div ref={ref}>
        <motion.div ref={view} className="pano" style={{ clipPath: clip }} data-cursor="Drag">
          <motion.div className="pano-track" drag="x" style={{ x }} dragConstraints={{ left: -limit, right: limit }} dragElastic={0.08}>
            <Room finish={finish} />
          </motion.div>
        </motion.div>
      </div>
      <div className="stats">
        <Count to={3.9} dec={1} label="Ceiling height, metres" />
        <Count to={38} label="Floors in the centre tower" />
        <Count to={2.4} dec={1} label="Hectares of private garden" />
        <Count to={24} label="Hours of concierge a day" />
      </div>
    </section>
  )
}
