import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const smokeParticles = useRef([])
  const mousePos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current

    let animFrame

    const onMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
      if (dot) {
        dot.style.left = e.clientX + 'px'
        dot.style.top = e.clientY + 'px'
      }
      // Create smoke particle
      if (Math.random() > 0.65) createSmokeParticle(e.clientX, e.clientY)
    }

    const animate = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.12
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.12
      if (ring) {
        ring.style.left = ringPos.current.x + 'px'
        ring.style.top = ringPos.current.y + 'px'
      }
      animFrame = requestAnimationFrame(animate)
    }

    animate()
    window.addEventListener('mousemove', onMouseMove)

    const onMouseDown = () => {
      if (dot) dot.style.transform = 'translate(-50%, -50%) scale(1.8)'
      if (ring) { ring.style.width = '60px'; ring.style.height = '60px' }
    }
    const onMouseUp = () => {
      if (dot) dot.style.transform = 'translate(-50%, -50%) scale(1)'
      if (ring) { ring.style.width = '40px'; ring.style.height = '40px' }
    }

    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      cancelAnimationFrame(animFrame)
    }
  }, [])

  const createSmokeParticle = (x, y) => {
    const particle = document.createElement('div')
    const size = Math.random() * 20 + 8
    particle.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: ${size}px;
      height: ${size}px;
      background: radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%);
      border-radius: 50%;
      pointer-events: none;
      z-index: 99990;
      transform: translate(-50%, -50%);
      transition: none;
    `
    document.body.appendChild(particle)

    const dx = (Math.random() - 0.5) * 40
    const dy = -(Math.random() * 60 + 20)
    let opacity = 0.6
    let elapsed = 0

    const animate = () => {
      elapsed += 16
      opacity -= 0.025
      particle.style.transform = `translate(calc(-50% + ${dx * elapsed / 400}px), calc(-50% + ${dy * elapsed / 400}px)) scale(${1 + elapsed / 200})`
      particle.style.opacity = opacity
      if (opacity > 0) requestAnimationFrame(animate)
      else particle.remove()
    }
    requestAnimationFrame(animate)
  }

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
