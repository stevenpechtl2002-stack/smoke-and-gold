import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: 5, suffix: '+', label: 'Jahre Erfahrung' },
  { value: 50, suffix: '+', label: 'Tabak Sorten' },
  { value: 4.8, suffix: '★', label: 'Google Bewertung' },
]

function CountUp({ target, suffix, inView }) {
  const numRef = useRef(null)

  useEffect(() => {
    if (!inView || !numRef.current) return
    const isFloat = target % 1 !== 0
    const duration = 2
    const start = 0
    const startTime = performance.now()

    const update = (now) => {
      const elapsed = (now - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = start + (target - start) * eased
      if (numRef.current) {
        numRef.current.textContent = isFloat ? current.toFixed(1) : Math.floor(current)
      }
      if (progress < 1) requestAnimationFrame(update)
    }

    requestAnimationFrame(update)
  }, [inView, target])

  return (
    <span>
      <span ref={numRef}>0</span>
      {suffix}
    </span>
  )
}

export default function About() {
  const sectionRef = useRef(null)
  const imgRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    const img = imgRef.current
    if (!img) return

    const ctx = gsap.context(() => {
      gsap.fromTo(img,
        { y: -40 },
        {
          y: 40,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 0% 50%, rgba(26,15,0,0.8) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="w-12 h-px" style={{ background: 'linear-gradient(to right, #c9a84c, transparent)' }} />
            <span className="text-[9px] tracking-[0.5em] uppercase text-[#c9a84c]/60">Über Uns</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-[clamp(38px,5vw,70px)] font-light leading-none text-white mb-8"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Unsere
            <br />
            <em className="gold-shimmer not-italic">Geschichte</em>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="w-12 h-px bg-[#c9a84c] mb-8"
          />

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[15px] leading-[2] text-[#777] font-light mb-6"
          >
            Seit 2018 schaffen wir Momente die bleiben. Premium Tabak, handgefertigte Cocktails und eine Atmosphäre die ihresgleichen sucht.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-[14px] leading-[1.9] text-[#555] font-light"
          >
            Jeder Besuch ist eine Reise. Durch Aromen, durch Kulturen, durch Momente. Wir laden Sie ein, Teil unserer Geschichte zu werden.
          </motion.p>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.5 + i * 0.1 }}
                className="relative group"
              >
                <div
                  className="p-4 text-center"
                  style={{
                    border: '1px solid rgba(201,168,76,0.15)',
                    background: 'rgba(201,168,76,0.03)',
                    boxShadow: '0 0 20px rgba(201,168,76,0.05)',
                  }}
                >
                  <div
                    className="text-3xl font-light mb-1"
                    style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      color: '#c9a84c',
                      textShadow: '0 0 20px rgba(201,168,76,0.4)',
                    }}
                  >
                    <CountUp target={stat.value} suffix={stat.suffix} inView={inView} />
                  </div>
                  <div className="text-[9px] tracking-[0.25em] uppercase text-[#555]">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
            <img
              ref={imgRef}
              src="https://images.unsplash.com/photo-1542622524-ef4b54523c1b?w=800&q=80"
              alt="Shisha Bar Atmosphäre"
              className="w-full h-full object-cover"
              style={{ transform: 'scale(1.2)', filter: 'brightness(0.6) saturate(0.8)' }}
            />
            {/* Overlay */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to bottom, transparent 50%, rgba(8,8,8,0.8) 100%)',
              }}
            />
          </div>

          {/* Gold frame accent */}
          <div
            className="absolute -bottom-4 -right-4 w-32 h-32 pointer-events-none"
            style={{ border: '1px solid rgba(201,168,76,0.3)' }}
          />
          <div
            className="absolute -top-4 -left-4 w-20 h-20 pointer-events-none"
            style={{ border: '1px solid rgba(201,168,76,0.2)' }}
          />

          {/* Badge */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={inView ? { scale: 1, rotate: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6, type: 'spring' }}
            className="absolute -left-8 top-1/3 p-5 flex flex-col items-center justify-center"
            style={{
              background: '#c9a84c',
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
              width: 90,
              height: 90,
            }}
          >
            <span className="text-[8px] tracking-[0.2em] uppercase text-[#080808] font-medium text-center leading-tight">
              Seit<br />2018
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
