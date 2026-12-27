import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

function Shell({ open, onClose, label, children }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    if (open) addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [open, onClose])
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="veil" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div className="modal" role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.stopPropagation()} data-lenis-prevent
            initial={{ y: 80, borderTopLeftRadius: 300, borderTopRightRadius: 300 }} animate={{ y: 0, borderTopLeftRadius: 200, borderTopRightRadius: 200 }}
            exit={{ y: 80 }} transition={{ type: 'spring', damping: 24 }}>
            <button className="close" onClick={onClose} aria-label="Close">×</button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function CallModal({ open, onClose, note }) {
  const [sent, setSent] = useState(false)
  useEffect(() => { if (open) setSent(false) }, [open])
  return (
    <Shell open={open} onClose={onClose} label="Request a call">
      {sent ? (
        <div className="thanks">
          <motion.svg viewBox="0 0 60 60" width="80"><circle cx="30" cy="30" r="28" fill="none" stroke="currentColor" /><motion.path d="M17 31l9 9 18-20" fill="none" stroke="currentColor" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} /></motion.svg>
          <h3>Call requested</h3>
          <p>This is a preview, so nothing was sent. Connect the form to your CRM to receive requests.</p>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <h3>Request a call</h3>
          <p>{note || 'Tell us when to ring and we will walk you through the residences.'}</p>
          <label>Your name<input required name="name" autoComplete="name" /></label>
          <label>Phone number<input required name="phone" type="tel" autoComplete="tel" pattern="[0-9+\-\s()]{7,}" /></label>
          <label>Best time<select name="time"><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
          <button className="pill fill big">Request a call</button>
        </form>
      )}
    </Shell>
  )
}

const STAGES = [['Foundations', 100], ['Structure', 72], ['Facade', 38], ['Interiors', 12], ['Gardens', 0]]
export function ProgressModal({ open, onClose }) {
  return (
    <Shell open={open} onClose={onClose} label="Construction progress">
      <h3>Construction progress</h3>
      <p>Sample figures for layout. Replace with site reports.</p>
      {STAGES.map(([n, v], i) => (
        <div className="stage" key={n}>
          <span>{n}</span><span>{v}%</span>
          <div><motion.i initial={{ width: 0 }} animate={{ width: v + '%' }} transition={{ delay: 0.3 + i * 0.12, duration: 1 }} /></div>
        </div>
      ))}
    </Shell>
  )
}
