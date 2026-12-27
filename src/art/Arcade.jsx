import { C } from '../theme.js'

const arch = (x, y, w, h) => `M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}Z`

export default function Arcade() {
  return (
    <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-label="Illustration of the gilded arched entrance" role="img">
      <defs>
        <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.ivoryLight} /><stop offset=".55" stopColor={C.goldLight} /><stop offset="1" stopColor={C.goldDeep} /></linearGradient>
        <radialGradient id="lamp"><stop offset="0" stopColor={C.ivoryLight} /><stop offset=".3" stopColor={C.goldLight} stopOpacity=".7" /><stop offset="1" stopColor={C.goldLight} stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="1440" height="800" fill={C.navySoft} />
      {Array.from({ length: 62 }, (_, i) => <rect key={i} x={i * 24} width="10" height="800" fill={C.navy} />)}
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`translate(${i * 122 + 8} 0)`}>
          <rect width="90" height="150" fill={C.navyDeep} stroke={C.gold} strokeWidth="3" />
          {[20, 45, 70, 95, 120].map((y) => <path key={y} d={`M0 ${y + 20}L45 ${y - 8}L90 ${y + 20}`} fill="none" stroke={C.goldDeep} strokeWidth="3" />)}
        </g>
      ))}
      <rect y="165" width="1440" height="22" fill={C.ivoryDeep} /><rect y="187" width="1440" height="6" fill={C.gold} />
      {[60, 340, 620, 900, 1180].map((x, i) => (
        <g key={x}>
          <path d={arch(x - 22, 232, 244, 488)} fill={C.ivory} />
          <path d={arch(x - 8, 246, 216, 474)} fill={C.goldDeep} />
          <path d={arch(x, 254, 200, 466)} fill="url(#ag)" />
          {i === 2 ? (
            <g stroke={C.navy} fill="none" strokeWidth="3">
              <path d={arch(x + 30, 330, 140, 390)} /><path d={`M${x + 100} 330V720`} />
              {Array.from({ length: 6 }, (_, k) => <circle key={k} cx={x + 100} cy="400" r={12 + k * 11} strokeWidth="1.5" />)}
              <circle cx={x + 86} cy="560" r="10" fill={C.gold} /><circle cx={x + 114} cy="560" r="10" fill={C.gold} />
            </g>
          ) : (
            <g stroke={C.goldDeep} strokeWidth="3" fill="none">
              {[50, 100, 150].map((d) => <path key={d} d={`M${x + d} 300V720`} />)}
              <path d={`M${x} 470H${x + 200}`} />
            </g>
          )}
        </g>
      ))}
      {[320, 600, 880, 1160].map((x) => (
        <g key={x}>
          <circle className="glow" cx={x} cy="400" r="70" fill="url(#lamp)" />
          <circle cx={x} cy="400" r="13" fill={C.ivoryLight} />
          <path d={`M${x} 415V470`} stroke={C.gold} strokeWidth="4" />
        </g>
      ))}
      <rect y="720" width="1440" height="80" fill={C.ivoryDeep} />
      {[738, 758, 782].map((y) => <rect key={y} y={y} width="1440" height="3" fill={C.goldDeep} opacity=".5" />)}
      {[270, 1110].map((x) => (
        <g key={x} fill={C.navyDeep}>
          <path d={`M${x} 660q-80-50-40-120q10 50 34 70q-20-100 20-140q30 60 0 140q30-60 60-60q-6 70-50 110z`} />
          <path d={`M${x - 38} 660h80l-12 70h-56z`} fill={C.gold} />
        </g>
      ))}
      {[[560, 1], [860, 0.9]].map(([x, s]) => (
        <g key={x} transform={`translate(${x} 735) scale(${s})`} fill={C.navyDeep}>
          <circle cy="-175" r="16" /><path d="M-24-152q24-14 48 0l8 80h-14l-4 72h-14l-2-60h-2l-4 60h-14l-4-72h-12z" />
          <ellipse cy="2" rx="44" ry="6" opacity=".3" />
        </g>
      ))}
    </svg>
  )
}
