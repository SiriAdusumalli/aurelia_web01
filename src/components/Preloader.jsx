import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export function Fronds({ draw = true, className = 'fronds' }) {
  return (
    <svg className={className} viewBox="0 0 1000 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6].flatMap((i) => [-1, 1].map((s) => (
        <motion.path key={i + '' + s} fill="none" stroke="currentColor" strokeWidth="1"
          d={`M500 ${620 - i * 20} C ${500} ${430 - i * 55}, ${500 + s * (60 + i * 18)} ${340 - i * 55}, ${500 + s * (190 + i * 42)} ${250 - i * 52}`}
          initial={draw ? { pathLength: 0, opacity: 0 } : false}
          animate={draw ? { pathLength: 1, opacity: 0.55 } : undefined}
          transition={{ duration: 1.8, delay: i * 0.12, ease: 'easeInOut' }} />
      )))}
      <path d="M500 600V20" stroke="currentColor" strokeWidth="1" opacity=".5" />
    </svg>
  )
}

export default function Preloader({ show, onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let id, start
    const tick = (t) => {
      start ??= t
      const p = Math.min(1, (t - start) / 2200)
      setN(Math.round(100 * (1 - Math.pow(1 - p, 3))))
      if (p < 1) id = requestAnimationFrame(tick); else setTimeout(onDone, 350)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [onDone])
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="preloader" exit={{ clipPath: 'ellipse(120% 0% at 50% 0%)' }}
          initial={{ clipPath: 'ellipse(150% 150% at 50% 0%)' }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}>
          <Fronds />
          <motion.div className="pre-logo" initial={{ opacity: 0, letterSpacing: '.6em' }} animate={{ opacity: 1, letterSpacing: '.22em' }} transition={{ duration: 1.8 }}>AURELIA</motion.div>
          <div className="pre-count" role="status">{n}<sup>%</sup></div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
