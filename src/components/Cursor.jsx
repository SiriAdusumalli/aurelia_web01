import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

// A trailing ring; elements with data-cursor="Label" turn it into a filled gold disc.
export default function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 350, damping: 32 }), sy = useSpring(y, { stiffness: 350, damping: 32 })
  const [label, setLabel] = useState(''), [hot, setHot] = useState(false)
  const fine = matchMedia('(pointer: fine)').matches
  useEffect(() => {
    if (!fine) return
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY)
      const t = e.target instanceof Element ? e.target : null
      setLabel(t?.closest('[data-cursor]')?.dataset.cursor || '')
      setHot(!!t?.closest('a,button,input,select'))
    }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, [fine, x, y])
  if (!fine) return null
  return (
    <motion.div className="cursor" style={{ x: sx, y: sy }} aria-hidden="true">
      <motion.div className={'cursor-dot' + (label ? ' filled' : '')}
        animate={{ width: label ? 96 : hot ? 54 : 30, height: label ? 96 : hot ? 54 : 30 }}>
        <AnimatePresence>{label && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{label}</motion.span>}</AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
