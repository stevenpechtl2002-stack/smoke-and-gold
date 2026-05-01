import { useEffect, useRef } from 'react'

export default function SmokeCanvas({ className = '', particleCount = 40, mouseParallax = false }) {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: 0.5, y: 0.5 })
  const particlesRef = useRef([])
  const animFrameRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor(canvasWidth, canvasHeight) {
        this.reset(canvasWidth, canvasHeight)
      }

      reset(w, h) {
        this.x = Math.random() * w
        this.y = h + Math.random() * 100
        this.size = Math.random() * 80 + 30
        this.speedY = -(Math.random() * 0.5 + 0.15)
        this.speedX = (Math.random() - 0.5) * 0.3
        this.opacity = 0
        this.maxOpacity = Math.random() * 0.08 + 0.02
        this.life = 0
        this.maxLife = Math.random() * 400 + 200
        this.rotation = Math.random() * Math.PI * 2
        this.rotSpeed = (Math.random() - 0.5) * 0.005
        this.w = w
        this.h = h
      }

      update(mouseX, mouseY) {
        this.life++
        this.y += this.speedY
        this.x += this.speedX
        this.rotation += this.rotSpeed

        // Mouse parallax influence
        if (mouseParallax) {
          this.x += (mouseX - 0.5) * 0.08
        }

        const progress = this.life / this.maxLife
        if (progress < 0.2) this.opacity = (progress / 0.2) * this.maxOpacity
        else if (progress > 0.7) this.opacity = ((1 - progress) / 0.3) * this.maxOpacity
        else this.opacity = this.maxOpacity

        this.size += 0.08

        if (this.life >= this.maxLife) this.reset(this.w, this.h)
      }

      draw(ctx) {
        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotation)

        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size)
        gradient.addColorStop(0, `rgba(201, 168, 76, ${this.opacity * 0.3})`)
        gradient.addColorStop(0.4, `rgba(180, 140, 60, ${this.opacity * 0.15})`)
        gradient.addColorStop(1, `rgba(50, 30, 0, 0)`)

        ctx.beginPath()
        ctx.arc(0, 0, this.size, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
        ctx.restore()
      }
    }

    particlesRef.current = Array.from(
      { length: particleCount },
      () => {
        const p = new Particle(canvas.width, canvas.height)
        p.life = Math.random() * p.maxLife
        p.y = Math.random() * canvas.height
        return p
      }
    )

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particlesRef.current.forEach(p => {
        p.update(mouseRef.current.x, mouseRef.current.y)
        p.draw(ctx)
      })
      animFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      }
    }
    if (mouseParallax) window.addEventListener('mousemove', onMouseMove)

    return () => {
      cancelAnimationFrame(animFrameRef.current)
      window.removeEventListener('resize', resize)
      if (mouseParallax) window.removeEventListener('mousemove', onMouseMove)
    }
  }, [particleCount, mouseParallax])

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ pointerEvents: 'none' }}
    />
  )
}
