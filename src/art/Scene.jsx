import { C } from '../theme.js'

// Daily-life scenes in silhouette; the light changes with the time of day.
const LIGHT = {
  Morning: [C.ivoryLight, C.ivory, 250, 200],
  Afternoon: [C.ivory, C.goldLight, 300, 120],
  Evening: [C.navySoft, C.gold, 190, 330],
}
const Person = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={C.navyDeep}>
    <circle cy="-118" r="17" /><path d="M-22-96q22-13 44 0l9 62h-13l-5-32l2 66h-13l-4-40l-4 40h-13l2-66l-5 32h-13z" />
  </g>
)
export default function Scene({ time }) {
  const [a, b, sx, sy] = LIGHT[time]
  return (
    <svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${time} in the Aurelia garden`}>
      <rect width="400" height="520" style={{ fill: a, transition: 'fill 1s' }} />
      <circle style={{ cx: sx, cy: sy, fill: b, transition: 'all 1.2s' }} r="90" />
      <path d="M0 330q100-50 200-20t200-30V520H0z" fill={C.gold} />
      {[40, 110, 300, 370].map((x, i) => (
        <g key={x} className="sway" style={{ animationDelay: -i + 's' }}>
          <path d={`M${x} 400V250`} stroke={C.navy} strokeWidth="5" />
          <ellipse cx={x} cy="240" rx={34 + (i % 2) * 10} ry={70} fill={i % 2 ? C.goldDeep : C.navySoft} />
        </g>
      ))}
      <path d="M0 410q200-50 400 0V520H0z" fill={C.ivoryDeep} />
      <path d="M180 385q40 60-60 135h170q-70-60-90-135z" fill={C.ivoryLight} />
      {time === 'Morning' && <><Person x={170} y={450} /><Person x={232} y={455} s={0.62} /></>}
      {time === 'Afternoon' && <><Person x={160} y={455} s={0.9} /><Person x={215} y={450} /><circle cx="285" cy="452" r="14" fill={C.navyDeep} className="bounce" /></>}
      {time === 'Evening' && <><Person x={190} y={455} /><Person x={226} y={455} s={0.94} />{[70, 130, 270, 340].map((x) => <g key={x}><path d={`M${x} 440v-70`} stroke={C.navyDeep} strokeWidth="4" /><circle className="glow" cx={x} cy="365" r="10" fill={C.ivoryLight} /></g>)}</>}
    </svg>
  )
}
