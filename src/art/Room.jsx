import { C } from '../theme.js'

export const FINISHES = {
  'Ivory Stone': { wall: C.ivory, floor: C.ivoryDeep, sofa: C.ivoryLight, metal: C.gold, sky: C.ivoryLight },
  'Midnight Navy': { wall: C.navy, floor: C.navySoft, sofa: C.ivory, metal: C.goldLight, sky: C.ivory },
  'Royal Gold': { wall: C.goldDeep, floor: C.gold, sofa: C.navy, metal: C.ivoryLight, sky: C.ivoryLight },
}
export default function Room({ finish }) {
  const f = FINISHES[finish]
  const t = (fill) => ({ fill, transition: 'fill .9s' })
  return (
    <svg viewBox="0 0 2000 800" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Living room in the ${finish} finish`}>
      <rect width="2000" height="800" style={t(f.wall)} />
      {[80, 620, 1160].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 610V250a200 200 0 0 1 400 0V610z`} style={t(f.sky)} stroke={C.gold} strokeWidth="10" />
          {[[30, 250], [110, 350], [190, 210], [270, 300], [330, 180]].map(([dx, h], k) => (
            <g key={k} fill={C.navySoft} opacity=".55"><rect x={x + dx} y={610 - h - i * 18} width="46" height={h + i * 18} /><rect x={x + dx + 12} y={590 - h - i * 18} width="22" height="22" /></g>
          ))}
          <path d={`M${x + 200} 50V610M${x} 330H${x + 400}`} stroke={C.gold} strokeWidth="6" />
        </g>
      ))}
      <g style={t(f.metal)}>{Array.from({ length: 16 }, (_, i) => <rect key={i} x={1640 + i * 22} y="90" width="7" height="520" />)}</g>
      <rect y="610" width="2000" height="190" style={t(f.floor)} />
      {Array.from({ length: 21 }, (_, i) => <path key={i} d={`M${i * 100} 610L${i * 160 - 600} 800`} stroke={C.goldDeep} opacity=".35" />)}
      <ellipse cx="820" cy="735" rx="480" ry="52" style={t(f.metal)} opacity=".4" />
      <g style={t(f.sofa)}><rect x="520" y="520" width="560" height="130" rx="60" /><rect x="490" y="600" width="620" height="100" rx="34" /><rect x="480" y="560" width="90" height="140" rx="42" /><rect x="1030" y="560" width="90" height="140" rx="42" /></g>
      {[640, 960].map((x) => <rect key={x} x={x - 45} y="555" width="90" height="70" rx="20" style={t(f.metal)} />)}
      <ellipse cx="1330" cy="650" rx="140" ry="28" fill={C.ivoryLight} stroke={C.gold} strokeWidth="6" />
      <path d="M1250 670l-20 70M1410 670l20 70" stroke={C.gold} strokeWidth="9" />
      <path d="M1310 640q-30-50 5-85q35 35 5 85z" fill={C.goldDeep} />
      {[[360, 190], [820, 260], [920, 180], [1500, 230]].map(([x, y], i) => (
        <g key={x} className="swing" style={{ animationDelay: -i * 1.3 + 's', transformOrigin: `${x}px 0px` }}>
          <path d={`M${x} 0V${y}`} stroke={C.gold} strokeWidth="3" />
          <path d={`M${x - 60} ${y + 62}a60 62 0 0 1 120 0z`} style={t(f.metal)} />
          <ellipse className="glow" cx={x} cy={y + 66} rx="52" ry="9" fill={C.ivoryLight} />
        </g>
      ))}
    </svg>
  )
}
