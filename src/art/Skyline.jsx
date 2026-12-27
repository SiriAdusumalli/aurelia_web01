import { C } from '../theme.js'

// Art-deco towers drawn in code: stepped setbacks, gilded fins, lit windows.
const rand = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647

export function Tower({ x, base, w, h, r }) {
  const tiers = [[1, 0.66], [0.78, 0.2], [0.54, 0.09], [0.3, 0.05]]
  let y = base
  return (
    <g>
      {tiers.map(([wf, hf], t) => {
        const tw = w * wf, th = h * hf, tx = x + (w - tw) / 2
        y -= th
        const cols = Math.max(2, Math.floor(tw / 14)), rows = Math.floor(th / 14)
        return (
          <g key={t}>
            <rect x={tx} y={y} width={tw} height={th + 1} fill={C.navySoft} />
            <rect x={tx} y={y} width={tw / 2} height={th + 1} fill={C.goldDeep} opacity=".28" />
            {Array.from({ length: cols * rows }, (_, k) => r() > 0.42 && (
              <rect key={k} x={tx + (k % cols) * (tw / cols) + tw / cols / 2 - 2} y={y + Math.floor(k / cols) * 14 + 5} width="4" height="7"
                fill={r() > 0.5 ? C.goldLight : C.ivory} opacity={0.35 + r() * 0.65} />
            ))}
            {Array.from({ length: cols + 1 }, (_, c) => (
              <path key={c} d={`M${tx + c * (tw / cols)} ${y + th}V${y - 4}q2 -8 4 0V${y + th}`} fill={C.gold} opacity=".75" />
            ))}
            <rect x={tx - 3} y={y} width={tw + 6} height="3" fill={C.goldLight} />
          </g>
        )
      })}
      <rect x={x + w / 2 - 1} y={y - h * 0.08} width="2" height={h * 0.08} fill={C.goldLight} />
    </g>
  )
}

export default function Skyline({ seed = 5, className = '' }) {
  const r = rand(seed * 977 + 13)
  const back = Array.from({ length: 24 }, (_, i) => ({ x: i * 62 - 20, h: 90 + r() * 170, w: 46 + r() * 30 }))
  return (
    <svg className={'skyline ' + className} viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {back.map((b, i) => <rect key={i} x={b.x} y={600 - b.h} width={b.w} height={b.h} fill={C.navySoft} opacity=".45" />)}
      <Tower x={190} base={600} w={150} h={370} r={r} />
      <Tower x={420} base={600} w={115} h={270} r={r} />
      <Tower x={645} base={600} w={180} h={520} r={r} />
      <Tower x={930} base={600} w={125} h={330} r={r} />
      <Tower x={1110} base={600} w={160} h={430} r={r} />
      <rect y="588" width="1440" height="12" fill={C.navyDeep} />
    </svg>
  )
}
