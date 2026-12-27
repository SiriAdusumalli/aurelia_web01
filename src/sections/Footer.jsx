import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Skyline from '../art/Skyline.jsx'
import Magnetic from '../components/Magnetic.jsx'
import { go, NAV } from '../data.js'

export default function Footer({ onCall, onProgress }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['30%', '0%'])
  return (
    <footer ref={ref}>
      <div className="foot-sky">
        <motion.div style={{ y }}><Skyline seed={21} /></motion.div>
        <div className="call-circle"><Magnetic strength={0.5}><button onClick={() => onCall()}>Request<br />a call</button></Magnetic></div>
      </div>
      <div className="marquee" aria-hidden="true"><div>{[0, 1].map((i) => <span key={i}>AURELIA ✦ GOLDEN HOURS ✦ AURELIA ✦ GOLDEN HOURS ✦ </span>)}</div></div>
      <div className="foot-grid">
        <div><h4>Sales gallery</h4><p>Add your street address<br />Open daily, 9 am to 9 pm</p></div>
        <nav>{NAV.map(([id, l]) => <button key={id} onClick={() => go(id)}>{l}</button>)}</nav>
        <p className="legal">Images are illustrations. Areas, distances, dates and specifications are sample figures, and are not an offer.</p>
      </div>
      <div className="foot-end">
        <span>© 2026 Aurelia</span>
        <button className="pill fill" onClick={onProgress}>Construction progress</button>
        <button className="pill fill round" onClick={() => go('top')} aria-label="Back to top">↑</button>
      </div>
    </footer>
  )
}
