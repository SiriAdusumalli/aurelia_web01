import { useEffect, useState } from 'react'
import * as THREE from 'three'

// Shared renderer setup: sizes to its container, renders only while on screen.
export function useThree(ref, build) {
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const el = ref.current
    let renderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { setFailed(true); return }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
    el.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 400)
    const { update, dispose } = build({ scene, camera, el })
    const size = () => {
      const w = el.clientWidth || 1, h = el.clientHeight || 1
      renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(size); ro.observe(el); size()
    let visible = false, id
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(el)
    const clock = new THREE.Clock()
    const loop = () => { id = requestAnimationFrame(loop); const dt = Math.min(clock.getDelta(), 0.05); if (visible) { update(dt, clock.elapsedTime); renderer.render(scene, camera) } }
    loop()
    return () => {
      cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); dispose?.()
      scene.traverse((o) => { o.geometry?.dispose(); [].concat(o.material || []).forEach((m) => m.dispose()) })
      renderer.dispose(); renderer.domElement.remove()
    }
  }, [])
  return failed
}
