import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Map3D from '../three/Map3D.jsx'
import { PLACES } from '../data.js'
import Reveal from '../components/Reveal.jsx'
import Skyline from '../art/Skyline.jsx'

export default function Location() {
  const [active, setActive] = useState(null)
  const [mode, setMode] = useState('car')
  const idx = PLACES.findIndex((q) => q.id === active)
  const p = idx >= 0 ? PLACES[idx] : null
  return (
    <section id="location" className="location">
      <div className="section-head">
        <Reveal lines={['On the river bend']} />
        <p>Turn the city, then pick a marker to see how long the ride takes.</p>
      </div>
      <div className="map-wrap">
        <Map3D active={active} onPick={(id) => setActive(id === active ? null : id)} />
        <div className="chips">
          {PLACES.map((q) => <button key={q.id} aria-pressed={q.id === active} onClick={() => setActive(q.id === active ? null : q.id)}>{q.kind}</button>)}
        </div>
        <AnimatePresence>
          {p && (
            <motion.aside
              className="spot-card"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ type: 'spring', damping: 26, stiffness: 240 }}
              data-lenis-prevent
            >
              <div className="spot-top">
                <span className="spot-badge">{p.kind} · SPOT #{String(idx + 1).padStart(2, '0')}</span>
                <button className="spot-close" onClick={() => setActive(null)} aria-label="Close">×</button>
              </div>
              <h3 className="spot-title">{p.name}</h3>
              <p className="spot-sub">{p.text}</p>

              <div className="spot-modes" role="group" aria-label="Travel mode">
                <button type="button" className={mode === 'car' ? 'active' : ''} onClick={() => setMode('car')}>
                  <b>{p.min ? `${p.min} min` : '0 min'}</b>
                  <span>Via River Blvd</span>
                </button>
                <button type="button" className={mode === 'bike' ? 'active' : ''} onClick={() => setMode('bike')}>
                  <b>{p.min ? `${Math.round(p.min * 1.5)} min` : '0 min'}</b>
                  <span>by Bike</span>
                </button>
                <button type="button" className={mode === 'walk' ? 'active' : ''} onClick={() => setMode('walk')}>
                  <b>{p.min ? `${Math.round(p.min * 2.25)} min` : '0 min'}</b>
                  <span>On foot</span>
                </button>
              </div>

              <div className="spot-thumb">
                <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>

              <div className="spot-meta">Distance: {(p.min * 0.22).toFixed(1)} km · Riverside district</div>
              <div className="spot-tags">
                <span>✓ {p.kind}</span>
                <span>✓ Waterfront</span>
                <span>✓ Concierge</span>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
