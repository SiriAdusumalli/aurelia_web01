import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { NAV, go, HOMES } from '../data.js'
import Skyline from '../art/Skyline.jsx'

export default function Header({ saved, onCall }) {
  const [open, setOpen] = useState(false), [hidden, setHidden] = useState(false), [solid, setSolid] = useState(false)
  const [favs, setFavs] = useState(false), [hover, setHover] = useState(0)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (v) => { setHidden(v > 300 && v > scrollY.getPrevious()); setSolid(v > 80) })
  const jump = (id) => { setOpen(false); setFavs(false); setTimeout(() => go(id), 50) }
  return (
    <>
      <motion.header className={'header' + (solid && !open ? ' solid' : '')} animate={{ y: hidden && !open && !favs ? -100 : 0 }} transition={{ duration: 0.45 }}>
        <div className="h-left">
          <button className="pill fill" onClick={() => setOpen(!open)} aria-expanded={open}>
            <span className={'burger' + (open ? ' x' : '')}><i /><i /></span>{open ? 'Close' : 'Menu'}
          </button>
          <button className="pill wide" onClick={() => jump('residences')}>Select residence</button>
          <button className="pill wide" onClick={() => jump('interiors')}>Virtual tour</button>
        </div>
        <button className="logo" onClick={() => jump('top')}>AURELIA</button>
        <div className="h-right">
          <button className="pill round" aria-label={`Saved residences: ${saved.length}`} onClick={() => setFavs(!favs)}>
            <motion.span key={saved.length} initial={{ scale: 1.8 }} animate={{ scale: 1 }}>{saved.length ? '♥' : '♡'}</motion.span>
            {saved.length > 0 && <b>{saved.length}</b>}
          </button>
          <button className="pill fill" onClick={() => onCall()}>Request a call</button>
        </div>
        <AnimatePresence>
          {favs && (
            <motion.div className="favs" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              {saved.length === 0 ? <p>No saved residences yet. Tap the heart on any home to keep it here.</p>
                : HOMES.filter((h) => saved.includes(h.id)).map((h) => (
                  <button key={h.id} onClick={() => jump('residences')}><strong>{h.name}</strong><span>{h.area} m², floor {h.floor}</span></button>
                ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.nav className="menu" initial={{ clipPath: 'circle(0% at 60px 40px)' }} animate={{ clipPath: 'circle(160% at 60px 40px)' }}
            exit={{ clipPath: 'circle(0% at 60px 40px)' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} data-lenis-prevent>
            <ul>
              {NAV.map(([id, label], i) => (
                <li key={id}>
                  <motion.button initial={{ x: -80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 + i * 0.07 }}
                    onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onClick={() => jump(id)}>{label}</motion.button>
                </li>
              ))}
            </ul>
            <div className="menu-art">
              <AnimatePresence mode="wait">
                <motion.div key={hover} initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                  <Skyline seed={hover + 3} />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
