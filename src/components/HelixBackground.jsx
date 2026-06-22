import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const BASES = ['A', 'T', 'C', 'G']
const COMP = { A: 'T', T: 'A', C: 'G', G: 'C' }

// cache one canvas texture per letter
const texCache = {}
function letterTexture(ch) {
  if (texCache[ch]) return texCache[ch]
  const s = 128
  const c = document.createElement('canvas')
  c.width = c.height = s
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#0a0a0a'
  ctx.font = 'bold 92px "Helvetica Neue", Helvetica, Arial, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(ch, s / 2, s / 2 + 4)
  const t = new THREE.CanvasTexture(c)
  t.minFilter = THREE.LinearFilter
  texCache[ch] = t
  return t
}

export default function HelixBackground() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200)
    camera.position.set(0, 0, 34)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'

    const group = new THREE.Group()
    group.rotation.z = -0.04 // slight editorial tilt
    group.position.x = 7.5
    scene.add(group)

    const N = 150
    const R = 2.6
    const DY = 0.52
    const STEP = 0.2
    const nodes = []

    // backbone rungs (thin lines A <-> B)
    const rungGeo = new THREE.BufferGeometry()
    const rungPos = new Float32Array(N * 2 * 3)
    rungGeo.setAttribute('position', new THREE.BufferAttribute(rungPos, 3))
    const rungMat = new THREE.LineBasicMaterial({ color: 0xa0a0a8, transparent: true, opacity: 0.32 })
    const rungs = new THREE.LineSegments(rungGeo, rungMat)
    group.add(rungs)

    for (let i = 0; i < N; i++) {
      const base = BASES[(Math.random() * 4) | 0]
      const y = (i - N / 2) * DY
      const a = letterSprite(base)
      const b = letterSprite(COMP[base])
      group.add(a, b)
      nodes.push({ a, b, baseAngle: i * STEP, y })
    }

    function letterSprite(ch) {
      const m = new THREE.SpriteMaterial({ map: letterTexture(ch), transparent: true, depthTest: false, depthWrite: false })
      const s = new THREE.Sprite(m)
      s.scale.set(0.46, 0.46, 1)
      return s
    }

    function resize() {
      const w = mount.clientWidth || 1
      const h = mount.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(mount)

    let raf
    let phase = 0
    let last = performance.now()
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      phase += dt * 0.28

      const pos = rungGeo.attributes.position.array
      for (let i = 0; i < N; i++) {
        const n = nodes[i]
        const ang = n.baseAngle + phase
        const ax = Math.cos(ang) * R
        const az = Math.sin(ang) * R
        const bx = Math.cos(ang + Math.PI) * R
        const bz = Math.sin(ang + Math.PI) * R
        n.a.position.set(ax, n.y, az)
        n.b.position.set(bx, n.y, bz)
        // depth-based opacity: front (z>0, toward camera) crisp, back faint
        const fa = (az / R) * 0.5 + 0.5
        const fb = (bz / R) * 0.5 + 0.5
        n.a.material.opacity = 0.04 + 0.92 * fa * fa
        n.b.material.opacity = 0.04 + 0.92 * fb * fb
        const o = i * 6
        pos[o] = ax; pos[o + 1] = n.y; pos[o + 2] = az
        pos[o + 3] = bx; pos[o + 4] = n.y; pos[o + 5] = bz
      }
      rungGeo.attributes.position.needsUpdate = true

      renderer.render(scene, camera)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      renderer.dispose()
      rungGeo.dispose()
      nodes.forEach((n) => { n.a.material.dispose(); n.b.material.dispose() })
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 pointer-events-none" />
}
