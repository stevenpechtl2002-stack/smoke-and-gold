import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const reviews = [
  { stars: 5, text: 'Beste Shisha Bar der Stadt — immer wieder! Die Atmosphäre ist einzigartig und das Personal unfassbar freundlich.', author: 'Marco R.', date: 'vor 2 Wochen' },
  { stars: 5, text: 'Atmosphäre ist unglaublich! Man fühlt sich sofort wohl und vergisst die Zeit. Absolut empfehlenswert!', author: 'Sarah M.', date: 'vor 1 Monat' },
  { stars: 5, text: 'VIP Erfahrung für kleines Geld! Das Paket war perfekt für unsere Gruppe. Kommen definitiv wieder!', author: 'Thomas K.', date: 'vor 3 Wochen' },
  { stars: 5, text: 'Tabak Auswahl ist riesig! Endlich mal eine Bar die wirklich Premium Produkte anbietet. Top!', author: 'Lisa W.', date: 'vor 1 Woche' },
  { stars: 5, text: 'Jeden Freitag unser Treffpunkt! Die Bar ist zu unserem zweiten Wohnzimmer geworden. 10/10!', author: 'Kevin S.', date: 'vor 2 Tagen' },
  { stars: 5, text: 'Einfach perfekt. Die Cocktails sind erstklassig und die Shishas brennen gleichmäßig und lang.', author: 'Anna B.', date: 'vor 4 Wochen' },
]

function StarRating({ stars }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(stars)].map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#c9a84c">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const totalWidth = track.scrollWidth / 2
    let x = 0
    let paused = false
    let animFrame

    const animate = () => {
      if (!paused) {
        x -= 0.5
        if (Math.abs(x) >= totalWidth) x = 0
        track.style.transform = `translateX(${x}px)`
      }
      animFrame = requestAnimationFrame(animate)
    }

    animate()

    track.addEventListener('mouseenter', () => paused = true)
    track.addEventListener('mouseleave', () => paused = false)

    return () => {
      cancelAnimationFrame(animFrame)
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative py-32 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(26,15,0,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-16 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <span className="w-16 h-px" style={{ background: 'linear-gradient(to right, transparent, #c9a84c)' }} />
            <span className="text-[9px] tracking-[0.5em] uppercase text-[#c9a84c]/60">Bewertungen</span>
            <span className="w-16 h-px" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="flex items-center justify-center gap-6 mb-4"
          >
            {/* Google Logo */}
            <svg width="28" height="28" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <div className="flex items-baseline gap-2">
              <span
                className="text-[72px] font-light leading-none"
                style={{ fontFamily: 'Cormorant Garamond, serif', color: '#c9a84c' }}
              >
                4.8
              </span>
              <div className="flex flex-col">
                <StarRating stars={5} />
                <span className="text-[10px] text-[#555] mt-1 tracking-wider">Google Bewertung</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden">
          <div ref={trackRef} className="flex gap-5 w-max" style={{ willChange: 'transform' }}>
            {[...reviews, ...reviews].map((review, i) => (
              <ReviewCard key={i} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ReviewCard({ review }) {
  return (
    <div
      className="flex-shrink-0 w-80 p-7 group hover:scale-[1.02] transition-all duration-300"
      style={{
        background: '#111',
        border: '1px solid rgba(255,255,255,0.05)',
      }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 30px rgba(201,168,76,0.1), inset 0 0 30px rgba(201,168,76,0.03)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
    >
      <StarRating stars={review.stars} />
      <p className="mt-4 text-[13px] leading-relaxed text-[#666] font-light">
        "{review.text}"
      </p>
      <div className="mt-5 flex items-center justify-between">
        <div>
          <div className="text-[12px] text-white font-medium">{review.author}</div>
          <div className="text-[10px] text-[#444] mt-0.5">{review.date}</div>
        </div>
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center text-[8px] font-medium text-[#080808]"
          style={{ background: '#c9a84c' }}
        >
          {review.author[0]}
        </div>
      </div>
    </div>
  )
}
