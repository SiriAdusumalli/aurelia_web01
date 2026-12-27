import { useRef } from 'react'
import * as THREE from 'three'
import { useThree } from './useThree.js'
import { C } from '../theme.js'
import { PLACES } from '../data.js'

export default function Map3D({ active, onPick }) {
  const ref = useRef(null), pins = useRef({}), sel = useRef(active)
  sel.current = active
  const failed = useThree(ref, ({ scene, camera, el }) => {
    scene.add(new THREE.HemisphereLight('#ffffff', C.goldDeep, 1.5))
    const sun = new THREE.DirectionalLight(C.ivoryLight, 1.8); sun.position.set(-20, 30, 14); scene.add(sun)
    const mat = (color, extra) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...extra })
    const ground = new THREE.Mesh(new THREE.CircleGeometry(48, 72), mat(C.ivory)); ground.rotation.x = -Math.PI / 2; scene.add(ground)
    const riverZ = (x) => 8 * Math.sin(x * 0.13) + 8
    const pts = []; for (let x = -47; x <= 47; x += 2) pts.push(new THREE.Vector3(x, 0, riverZ(x)))
    const curve = new THREE.CatmullRomCurve3(pts)
    const river = new THREE.Mesh(new THREE.TubeGeometry(curve, 200, 2.1, 10), mat(C.navy, { metalness: 0.3, roughness: 0.3 })); river.scale.y = 0.06; scene.add(river)
    let s = 42; const r = () => (s = (s * 16807) % 2147483647) / 2147483647
    const blocks = []
    for (let x = -44; x < 44; x += 2.1) for (let z = -44; z < 44; z += 2.1) {
      if (Math.hypot(x, z) > 44 || Math.abs(z - riverZ(x)) < 3.6 || Math.hypot(x, z) < 5 || r() < 0.2) continue
      if (PLACES.some((p) => Math.hypot(x - p.x, z - p.z) < 2.4)) continue
      blocks.push([x + r() * 0.3, z + r() * 0.3, 0.8 + r() * 0.8, 0.25 + r() * r() * 2.4, 0.8 + r() * 0.8])
    }
    const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat(C.ivoryLight), blocks.length)
    const m = new THREE.Matrix4()
    blocks.forEach(([x, z, w, h, d], i) => inst.setMatrixAt(i, m.makeScale(w, h, d).setPosition(x, h / 2, z))); scene.add(inst)
    const trees = new THREE.InstancedMesh(new THREE.ConeGeometry(0.38, 1, 7), mat(C.goldDeep), 260)
    for (let i = 0; i < 260; i++) {
      const near = i < 90, p = near ? { x: 0, z: 0 } : PLACES[1]
      const a = r() * 7, d = (near ? 2.6 : 1.4) + r() * (near ? 4 : 3.4)
      trees.setMatrixAt(i, m.makeTranslation(p.x + Math.cos(a) * d, 0.5, p.z + Math.sin(a) * d))
    }
    scene.add(trees)
    const gold = mat(C.gold, { metalness: 0.5, roughness: 0.35 })
    ;[[-1.8, 0.6, 6], [0, -1, 9], [1.8, 0.7, 7]].forEach(([x, z, h]) => {
      for (let t = 0; t < 3; t++) { const w = 1.4 - t * 0.35, hh = [h * 0.7, h * 0.2, h * 0.1][t]; const b = new THREE.Mesh(new THREE.BoxGeometry(w, hh, w), gold); b.position.set(x, [0, h * 0.7, h * 0.9][t] + hh / 2, z); scene.add(b) }
    })
    PLACES.slice(1).forEach((p) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.4, 1.3, 24), mat(C.goldLight)); b.position.set(p.x, 0.65, p.z); scene.add(b) })

    let theta = 0.3, radius = 46, last = null, target = new THREE.Vector3(), idle = 0
    const down = (e) => { if (!e.target.closest('button')) last = e.clientX }
    const move = (e) => { if (last !== null) { theta -= (e.clientX - last) * 0.006; last = e.clientX; idle = 0 } }
    const up = () => { last = null }
    el.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up)
    const v = new THREE.Vector3()
    return {
      update(dt) {
        idle += dt
        const p = PLACES.find((q) => q.id === sel.current)
        if (!p && idle > 3) theta += dt * 0.05
        const k = Math.min(1, dt * 3)
        target.lerp(v.set(p ? p.x : 0, 0, p ? p.z : 0), k)
        radius += ((p ? 27 : camera.aspect < 0.9 ? 74 : 46) - radius) * k
        camera.position.set(target.x + Math.sin(theta) * radius, radius * 0.6, target.z + Math.cos(theta) * radius)
        camera.lookAt(target); camera.updateMatrixWorld()
        PLACES.forEach((q) => {
          const node = pins.current[q.id]; if (!node) return
          v.set(q.x, q.id === 'aurelia' ? 10.5 : 2.6, q.z).project(camera)
          const vis = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05
          node.style.visibility = vis ? 'visible' : 'hidden'
          node.style.transform = `translate(${((v.x + 1) / 2) * el.clientWidth}px, ${((1 - v.y) / 2) * el.clientHeight}px)`
        })
      },
      dispose() { el.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up) },
    }
  })
  return (
    <div ref={ref} className="canvas map-canvas" data-cursor={active ? undefined : 'Drag'}>
      {PLACES.map((p) => (
        <div key={p.id} className="pin-anchor" ref={(n) => (pins.current[p.id] = n)} style={failed ? { position: 'relative' } : undefined}>
          <button className={'pin' + (p.id === 'aurelia' ? ' home' : '') + (p.id === active ? ' on' : '')} onClick={() => onPick(p.id)} aria-label={p.name} data-cursor="">
            <span>{p.id === 'aurelia' ? 'A' : p.min}</span><em>{p.name}</em>
          </button>
        </div>
      ))}
    </div>
  )
}
