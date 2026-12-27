import { motion } from 'framer-motion'

// Masked line-by-line headline reveal.
export default function Reveal({ lines, as = 'h2', className = '' }) {
  const Tag = motion[as]
  return (
    <Tag className={'reveal ' + className} initial="off" whileInView="on" viewport={{ once: true, amount: 0.4 }} transition={{ staggerChildren: 0.12 }}>
      {lines.map((l) => (
        <span className="mask" key={l}>
          <motion.span variants={{ off: { y: '110%', rotate: 4 }, on: { y: '0%', rotate: 0 } }} transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}>{l} </motion.span>
        </span>
      ))}
    </Tag>
  )
}
