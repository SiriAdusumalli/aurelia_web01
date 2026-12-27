import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import Tower3D from '../three/Tower3D.jsx'

const STEPS = [
  {
    title: 'The Crown',
    sub: 'GILDED SPIRE & SKYLINE SETBACKS',
    text: 'Stepped setbacks finish in a gilded spire that catches the last light long after the streets have dimmed.',
    tags: ['Gilded Spire', 'Stepped Setbacks', 'Skyline Beacon']
  },
  {
    title: 'The Shaft',
    sub: 'EXTERIOR FAÇADE & SOLAR SHADING',
    text: 'Slender golden fins run the full height, framing deep windows and shading every room from the high sun.',
    tags: ['Anodized Golden Fins', 'Passive Solar Shading', 'Full-Height Verticality']
  },
  {
    title: 'The Podium',
    sub: 'IVORY STONE & PRIVATE AMENITIES',
    text: 'An ivory stone base meets the garden at a human scale, with lobbies, a library and a winter lounge.',
    tags: ['Ivory Stone Base', 'Winter Lounge', 'Private Library']
  },
  {
    title: 'The Entrance',
    sub: 'PORTICO & GARDEN ARRIVAL',
    text: 'A double-height bronze canopy welcomes residents off the river bend into a quiet, lantern-lit court.',
    tags: ['Bronze Canopy', 'Lantern Court', '24h Concierge']
  }
]

export default function Architecture() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(p, [0, 1], ['4%', '-30%'])
  const [step, setStep] = useState(0)
  const [open, setOpen] = useState(true)
  useMotionValueEvent(p, 'change', (v) => setStep(v < 0.25 ? 0 : v < 0.5 ? 1 : v < 0.75 ? 2 : 3))
  const cur = STEPS[step]
  return (
    <section id="architecture" ref={ref} className="arch-sec">
      <div className="arch-sticky">
        <motion.h2 className="giant" style={{ x }}>ARCHITECTURE</motion.h2>
        <Tower3D progress={p} />
        <div className="arch-steps" aria-label="Architectural parts">
          {STEPS.map((s, i) => (
            <button key={s.title} type="button" className={i === step ? 'on' : ''} onClick={() => { setStep(i); setOpen(true) }}>
              <span>{String(i + 1).padStart(2, '0')}</span> {s.title}
            </button>
          ))}
        </div>
        <AnimatePresence>
          {open && (
            <motion.aside
              className={'arch-card' + (step % 2 === 1 ? ' right' : '')}
              initial={{ opacity: 0, x: step % 2 === 1 ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: step % 2 === 1 ? 24 : -24 }}
              transition={{ duration: 0.3 }}
            >
              <div className="arch-card-top">
                <span>{String(step + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')} · ARCHITECTURAL ANATOMY</span>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close">×</button>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
                  <h3>{cur.title}</h3>
                  <p className="arch-sub">{cur.sub}</p>
                  <p className="arch-desc">{cur.text}</p>
                  <div className="arch-tags">
                    {cur.tags.map((t) => <span key={t}>✓ {t}</span>)}
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="arch-card-foot">
                <button type="button" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>← PREVIOUS</button>
                <span>{String(step + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}</span>
                <button type="button" disabled={step === STEPS.length - 1} onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}>NEXT →</button>
              </div>
              <div className="arch-pointer" aria-hidden="true"><i /></div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
