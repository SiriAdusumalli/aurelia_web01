import { useRef } from 'react'
import * as THREE from 'three'
import { useThree } from './useThree.js'
import { C } from '../theme.js'
import Skyline from '../art/Skyline.jsx'

function windows(cols, rows, seed) {
  const cv = document.createElement('canvas'); cv.width = cols * 32; cv.height = rows * 48
  const g = cv.getContext('2d'); let s = seed
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  g.fillStyle = C.navy; g.fillRect(0, 0, cv.width, cv.height)
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const lit = r() > 0.45
    g.fillStyle = lit ? (r() > 0.5 ? C.goldLight : C.ivory) : C.navySoft
    g.globalAlpha = lit ? 0.55 + r() * 0.45 : 1
    g.fillRect(i * 32 + 8, j * 48 + 8, 16, 32)
    g.globalAlpha = 1
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  return t
}

function makeTower(seed) {
  const group = new THREE.Group()
  const gold = new THREE.MeshStandardMaterial({ color: C.gold, metalness: 0.65, roughness: 0.34 })
  const stone = new THREE.MeshStandardMaterial({ color: C.ivoryDeep, roughness: 0.7 })
  const box = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); group.add(b); return b }
  const tiers = [[7, 3, 7, stone], [6, 12, 6], [4.8, 5, 4.8], [3.5, 3, 3.5], [2.2, 2, 2.2]]
  let y = 0
  tiers.forEach(([w, h, d, m], i) => {
    const cols = Math.round(w * 1.7), tex = windows(cols, Math.round(h * 1.6), seed + i * 31)
    const face = m || new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: 0.45, roughness: 0.4 })
    const roof = new THREE.MeshStandardMaterial({ color: C.navyDeep })
    box(w, h, d, [face, face, roof, roof, face, face], 0, y + h / 2, 0)
    box(w + 0.3, 0.16, d + 0.3, gold, 0, y + h, 0)
    const n = Math.max(3, Math.round(w / 0.85))
    for (let k = 0; k <= n; k++) {
      const o = -w / 2 + (k * w) / n
      ;[[o, d / 2], [o, -d / 2], [w / 2, o], [-w / 2, o]].forEach(([x, z]) => {
        const fh = i === 0 ? h : h + 0.7
        box(0.13, fh, 0.13, gold, x, y + fh / 2, z)
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.45, 4), gold); cap.position.set(x, y + fh + 0.22, z); group.add(cap)
      })
    }
    y += h
  })
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.35, 4.5, 8), gold); spire.position.y = y + 2.25; group.add(spire)
  return group
}

export default function Tower3D({ progress }) {
  const ref = useRef(null)
  const failed = useThree(ref, ({ scene, camera, el }) => {
    const city = new THREE.Group(); scene.add(city)
    const main = makeTower(7); city.add(main)
    const left = makeTower(91); left.scale.setScalar(0.62); left.position.set(-10, 0, -7); city.add(left)
    const right = makeTower(353); right.scale.setScalar(0.72); right.position.set(10.5, 0, -9); city.add(right)
    const ground = new THREE.Mesh(new THREE.CircleGeometry(40, 64), new THREE.MeshBasicMaterial({ color: C.navyDeep }))
    ground.rotation.x = -Math.PI / 2; scene.add(ground)
    scene.add(new THREE.HemisphereLight(C.ivoryLight, C.navy, 1.3))
    const sun = new THREE.DirectionalLight(C.goldLight, 3.2); sun.position.set(14, 14, 12); scene.add(sun)
    const rim = new THREE.DirectionalLight(C.ivory, 1.4); rim.position.set(-16, 20, -10); scene.add(rim)
    let drag = 0, vel = 0, last = null, eased = 0
    const down = (e) => { last = e.clientX }
    const move = (e) => { if (last !== null) { vel = (e.clientX - last) * 0.006; drag += vel; last = e.clientX } }
    const up = () => { last = null }
    el.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up)
    return {
      update(dt) {
        eased += (progress.get() - eased) * Math.min(1, dt * 6)
        if (last === null) { drag += vel; vel *= 0.92 }
        city.rotation.y = 0.3 + eased * 0.75 + drag
        const narrow = camera.aspect < 0.9 ? 1.45 : 1
        const look = 27 - eased * 20
        camera.position.set(0, look + 1 + eased * 4, (15 + eased * 27) * narrow)
        camera.lookAt(0, look, 0)
      },
      dispose() { el.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up) },
    }
  })
  return <div ref={ref} className="canvas" data-cursor="Drag">{failed && <Skyline seed={4} />}</div>
}
