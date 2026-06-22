import { useEffect, useRef } from 'react'

const config = {
  particleCount: 60,
  particleSize: 1.5,
  particleSpeed: 0.2,
  connectionDistance: 150,
  particleColor: 'rgba(0, 0, 0, 0.15)',
}

export default function AgentCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let particles = []
    let raf

    const resize = () => {
      const parent = canvas.parentElement
      width = canvas.width = parent.clientWidth
      height = canvas.height = parent.clientHeight
    }

    class Particle {
      constructor() {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.vx = (Math.random() - 0.5) * config.particleSpeed
        this.vy = (Math.random() - 0.5) * config.particleSpeed
        this.baseSize = Math.random() * config.particleSize + 1
        this.pulse = Math.random() * Math.PI * 2
      }
      update() {
        this.x += this.vx
        this.y += this.vy
        if (this.x < 0 || this.x > width) this.vx *= -1
        if (this.y < 0 || this.y > height) this.vy *= -1
        this.pulse += 0.02
      }
      draw() {
        const currentSize = this.baseSize + Math.sin(this.pulse) * 0.5
        ctx.beginPath()
        ctx.arc(this.x, this.y, currentSize, 0, Math.PI * 2)
        ctx.fillStyle = config.particleColor
        ctx.fill()
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height)
      particles.forEach((p) => p.update())
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < config.connectionDistance) {
            const opacity = 1 - distance / config.connectionDistance
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(0, 0, 0, ${opacity * 0.1})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }
      particles.forEach((p) => p.draw())
      raf = requestAnimationFrame(animate)
    }

    resize()
    particles = Array.from({ length: config.particleCount }, () => new Particle())
    animate()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas id="agent-canvas" ref={canvasRef} />
}
