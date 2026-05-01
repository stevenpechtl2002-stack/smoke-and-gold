import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import SmokeCanvas from './SmokeCanvas'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)
  const heroRef = useRef(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 30, damping: 30 })
  const springY = useSpring(mouseY, { stiffness: 30, damping: 30 })

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300)

    const onMouseMove = (e) => {
      const rect = heroRef.current?.getBoundingClientRect()
      if (!rect) return
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      mouseX.set((e.clientX - cx) * 0.015)
      mouseY.set((e.clientY - cy) * 0.015)
    }
    window.addEventListener('mousemove', onMouseMove)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 50% 80%, #1a0f00 0%, #080808 60%)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1542622524-ef4b54523c1b?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(2px) brightness(0.4)',
        }}
      />

      {/* Gold radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(201,168,76,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Smoke Canvas */}
      <SmokeCanvas particleCount={60} mouseParallax={true} />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(8,8,8,0.7) 100%)',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6"
        style={{ x: springX, y: springY }}
      >
        {/* Pre-title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="block w-12 h-px" style={{ background: 'linear-gradient(to right, transparent, #c9a84c)' }} />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a84c]/70 font-light">
            Berlin · Premium · Seit 2018
          </span>
          <span className="block w-12 h-px" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
        </motion.div>

        {/* Main Headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: 120, opacity: 0 }}
            animate={loaded ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(52px,10vw,130px)] font-light leading-[0.9] tracking-[-0.02em]"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#f0e6cc' }}
          >
            EINE
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: 120, opacity: 0 }}
            animate={loaded ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="gold-shimmer text-[clamp(52px,10vw,130px)] font-light leading-[0.9] tracking-[-0.02em] italic"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            ERFAHRUNG
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: 120, opacity: 0 }}
            animate={loaded ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(52px,10vw,130px)] font-light leading-[0.9] tracking-[-0.02em]"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#f0e6cc' }}
          >
            DIE SIE NICHT
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h1
            initial={{ y: 120, opacity: 0 }}
            animate={loaded ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(52px,10vw,130px)] font-light leading-[0.9] tracking-[-0.02em]"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#f0e6cc' }}
          >
            VERGESSEN
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.8 }}
          className="text-[13px] tracking-[0.35em] uppercase text-[#888] font-light mb-12"
        >
          Premium Shisha · Cocktails · Atmosphäre
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={loaded ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 2.0 }}
          className="w-32 h-px mb-12"
          style={{ background: 'linear-gradient(to right, transparent, #c9a84c, transparent)' }}
        />

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 2.1 }}
        >
          <MagnetButton onClick={() => scrollTo('events')} />
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase text-[#c9a84c]/40">Scrollen</span>
        <div className="flex flex-col gap-1 items-center">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              animate={{ opacity: [0.2, 1, 0.2], y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="w-px h-3 rounded-full"
              style={{ background: '#c9a84c' }}
            />
          ))}
        </div>
      </motion.div>

      {/* Bottom gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #080808, transparent)' }}
      />
    </section>
  )
}

function MagnetButton({ onClick }) {
  const btnRef = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 20 })
  const springY = useSpring(y, { stiffness: 200, damping: 20 })

  const onMouseMove = (e) => {
    const rect = btnRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    x.set((e.clientX - cx) * 0.35)
    y.set((e.clientY - cy) * 0.35)
  }

  const onMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      ref={btnRef}
      style={{ x: springX, y: springY }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      className="relative px-10 py-4 text-[11px] tracking-[0.3em] uppercase font-medium overflow-hidden group"
      style={{
        background: 'linear-gradient(135deg, #c9a84c, #e8c96a)',
        color: '#080808',
        boxShadow: '0 0 30px rgba(201,168,76,0.35)',
      }}
    >
      <span className="relative z-10">Tisch reservieren</span>
      <motion.div
        className="absolute inset-0"
        initial={{ x: '-100%' }}
        whileHover={{ x: '0%' }}
        transition={{ duration: 0.4 }}
        style={{ background: 'linear-gradient(135deg, #e8c96a, #fff5aa)' }}
      />
    </motion.button>
  )
}
