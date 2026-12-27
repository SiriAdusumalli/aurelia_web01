import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HOMES } from '../data.js'
import Plan from '../art/Plan.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Residences({ saved, toggle, onCall }) {
  const [beds, setBeds] = useState(0), [id, setId] = useState(HOMES[1].id)
  const list = HOMES.filter((h) => !beds || h.beds === beds)
  const home = list.find((h) => h.id === id) || list[0]
  const fav = saved.includes(home.id)
  return (
    <section id="residences" className="residences">
      <div className="section-head">
        <Reveal lines={['Choose your floor']} />
        <div className="res-controls">
          <div className="tabs" role="group" aria-label="Bedrooms">
            {[0, 1, 2, 3].map((n) => (
              <button key={n} aria-pressed={beds === n} onClick={() => setBeds(n)}>
                {beds === n && <motion.i layoutId="beds" />}<span>{n ? n + ' bed' : 'All'}</span>
              </button>
            ))}
          </div>
          <a className="btn-3d" href="/choose-floor.html" target="_blank" rel="noopener noreferrer">3D Floor Selection</a>
        </div>
      </div>
      <div className="res-grid">
        <div className="elevation" aria-label="Floor picker">
          <div className="spire" />
          {Array.from({ length: 38 }, (_, i) => 38 - i).map((f) => {
            const h = HOMES.find((x) => x.floor === f), ok = h && list.includes(h)
            const width = f > 34 ? 42 : f > 28 ? 62 : f > 20 ? 80 : 100
            return ok ? (
              <motion.button key={f} className={'floor open' + (h === home ? ' on' : '')} style={{ width: width + '%' }} onClick={() => setId(h.id)} onPointerEnter={() => setId(h.id)} whileHover={{ scaleX: 1.08 }} aria-label={`${h.name}, floor ${f}`}>
                <em>{f}</em>
              </motion.button>
            ) : <div key={f} className="floor" style={{ width: width + '%' }} />
          })}
        </div>
        <AnimatePresence mode="wait">
          <motion.article key={home.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
            <header>
              <div><h3>{home.name}</h3><p>Residence {home.id}, {home.tower} tower</p></div>
              <motion.button className="heart" whileTap={{ scale: 1.5 }} aria-pressed={fav} aria-label={fav ? 'Remove from saved' : 'Save residence'} onClick={() => toggle(home.id)}>{fav ? '♥' : '♡'}</motion.button>
            </header>
            <Plan beds={home.beds} />
            <dl>
              <div><dt>Area</dt><dd>{home.area} m²</dd></div>
              <div><dt>Bedrooms</dt><dd>{home.beds}</dd></div>
              <div><dt>Floor</dt><dd>{home.floor}</dd></div>
              <div><dt>View</dt><dd className="text">{home.view}</dd></div>
            </dl>
            <button className="pill fill big" onClick={() => onCall(`Ask about ${home.name} (${home.id}), ${home.area} m² on floor ${home.floor}.`)}>Ask about this home</button>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  )
}
