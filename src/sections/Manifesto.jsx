import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Fronds } from '../components/Preloader.jsx'

const TEXT = 'A love of proportion and warm light led to Aurelia: three towers that bring the craft of Art Deco to the river, and turn an ordinary evening at home into an occasion.'

function Word({ children, p, range }) {
  const opacity = useTransform(p, range, [0.12, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

export default function Manifesto() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.55'] })
  const spin = useTransform(scrollYProgress, [0, 1], [0, 180])
  const words = TEXT.split(' ')
  return (
    <section className="manifesto">
      <motion.svg className="sunburst" viewBox="-100 -100 200 200" style={{ rotate: spin }} aria-hidden="true">
        {Array.from({ length: 48 }, (_, i) => <line key={i} x1="0" y1={i % 2 ? -40 : -28} x2="0" y2="-98" transform={`rotate(${i * 7.5})`} stroke="currentColor" strokeWidth=".4" />)}
        <circle r="22" fill="none" stroke="currentColor" strokeWidth=".6" />
      </motion.svg>
      <p ref={ref}>{words.map((w, i) => <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}</p>
      <Fronds draw={false} className="fronds low" />
    </section>
  )
}
