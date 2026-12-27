import { motion } from 'framer-motion'

export default function Plan({ beds }) {
  const w = 320 / beds
  const paths = ['M10 10H350V250H10Z', 'M10 130H350', ...Array.from({ length: beds - 1 }, (_, i) => `M${20 + w * (i + 1)} 10V130`), 'M230 130V250', 'M10 250Q180 290 350 250']
  return (
    <svg viewBox="0 0 360 290" className="plan" role="img" aria-label={`Sketch floor plan with ${beds} bedrooms`}>
      {paths.map((d, i) => <motion.path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: i * 0.1 }} />)}
      {Array.from({ length: beds }, (_, i) => (
        <g key={i} fill="none" stroke="currentColor" opacity=".7">
          <rect x={20 + w * i + w / 2 - 22} y="35" width="44" height="56" rx="3" /><path d={`M${20 + w * i + w / 2 - 22} 52h44`} />
        </g>
      ))}
      <text x="110" y="195">Living</text><text x="262" y="195">Kitchen</text>
    </svg>
  )
}
