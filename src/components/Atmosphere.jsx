import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SmokeCanvas from './SmokeCanvas'

gsap.registerPlugin(ScrollTrigger)

const panels = [
  {
    img: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1920&q=80',
    label: '01 — Atmosphäre',
    title: 'Zwischen Licht\nund Schatten',
    desc: 'Eine Welt für sich. Wo die Zeit langsamer wird und jeder Moment zählt. Orientalisches Flair trifft auf moderne Eleganz.',
  },
  {
    img: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1920&q=80',
    label: '02 — Shisha',
    title: 'Die Kunst\ndes Rauchens',
    desc: 'Jede Shisha ist ein Handwerk. Sorgfältig ausgewählter Tabak, perfekt gemischt und mit Liebe vorbereitet.',
  },
  {
    img: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1920&q=80',
    label: '03 — Bar',
    title: 'Cocktails die\nGeschichten erzählen',
    desc: 'Unsere Bartender kreieren mehr als Getränke. Sie kreieren Erlebnisse. Jeder Schluck ein neues Kapitel.',
  },
]

export default function Atmosphere() {
  const containerRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const track = trackRef.current
    if (!container || !track) return

    const panels = track.querySelectorAll('.atmo-panel')
    const totalWidth = panels.length * window.innerWidth

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -(totalWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          end: () => `+=${totalWidth}`,
          invalidateOnRefresh: true,
        },
      })

      panels.forEach((panel, i) => {
        const img = panel.querySelector('.panel-img')
        const text = panel.querySelector('.panel-text')

        gsap.fromTo(img,
          { scale: 1.1 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: panel,
              containerAnimation: gsap.getTweensOf(track)[0],
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        )

        gsap.fromTo(text,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: panel,
              containerAnimation: gsap.getTweensOf(track)[0],
              start: 'left 60%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <section id="atmosphere" ref={containerRef} className="overflow-hidden" style={{ height: '100vh' }}>
      <div ref={trackRef} className="flex h-full" style={{ width: `${panels.length * 100}vw` }}>
        {panels.map((panel, i) => (
          <div
            key={i}
            className="atmo-panel relative flex-shrink-0 overflow-hidden flex items-end"
            style={{ width: '100vw', height: '100vh' }}
          >
            {/* Background Image */}
            <div className="panel-img absolute inset-0">
              <img
                src={panel.img}
                alt=""
                className="w-full h-full object-cover"
                style={{ filter: 'brightness(0.35)' }}
              />
            </div>

            {/* Smoke overlay */}
            <SmokeCanvas particleCount={20} />

            {/* Gradient overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(to top, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.2) 40%, transparent 70%)',
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(to right, rgba(8,8,8,0.6) 0%, transparent 60%)',
              }}
            />

            {/* Gold side accent */}
            <div
              className="absolute left-0 top-0 bottom-0 w-px"
              style={{ background: 'linear-gradient(to bottom, transparent, #c9a84c, transparent)' }}
            />

            {/* Text Content */}
            <div className="panel-text relative z-10 p-10 md:p-16 lg:p-24 max-w-xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-[9px] tracking-[0.4em] uppercase text-[#c9a84c]/60">{panel.label}</span>
                <span className="block w-8 h-px bg-[#c9a84c]/40" />
              </div>
              <h2
                className="text-[clamp(36px,5vw,72px)] font-light leading-[1.0] text-white mb-6"
                style={{ fontFamily: 'Cormorant Garamond, serif', whiteSpace: 'pre-line' }}
              >
                {panel.title}
              </h2>
              <div className="w-12 h-px bg-[#c9a84c] mb-6" />
              <p className="text-[14px] leading-relaxed text-[#888] font-light max-w-sm">
                {panel.desc}
              </p>
            </div>

            {/* Panel number */}
            <div
              className="absolute right-10 top-1/2 -translate-y-1/2 text-[120px] font-light opacity-5"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#c9a84c', writingMode: 'vertical-rl' }}
            >
              0{i + 1}
            </div>
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 right-10 flex items-center gap-3 z-20">
        <span className="text-[9px] tracking-[0.3em] uppercase text-[#c9a84c]/40">Slide</span>
        <motion.div
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex gap-1"
        >
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-1 h-1 rounded-full bg-[#c9a84c]"
              style={{ opacity: 0.3 + i * 0.3 }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
