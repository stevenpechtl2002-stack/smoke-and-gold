import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function isOpen() {
  const now = new Date()
  const day = now.getDay()
  const hour = now.getHours()
  const minute = now.getMinutes()
  const time = hour * 60 + minute

  if (day >= 1 && day <= 4) return time >= 16 * 60 && time < 24 * 60 + 0
  if (day === 5 || day === 6) return time >= 16 * 60
  if (day === 0) return time >= 16 * 60 && time < 25 * 60
  return false
}

const contactCards = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.2">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
        <circle cx="12" cy="9" r="2.5"/>
      </svg>
    ),
    title: 'Adresse',
    content: (
      <div>
        <p className="text-[14px] text-[#888] leading-relaxed">Musterstraße 1<br />10115 Berlin</p>
        <a
          href="https://www.google.com/maps/search/Musterstraße+1+Berlin"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-[#c9a84c] hover:underline"
        >
          Route berechnen →
        </a>
      </div>
    ),
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.2">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: 'Öffnungszeiten',
    content: <OpeningHours />,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.2">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.12 1.18 2 2 0 012.11 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.12 6.12l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    title: 'Kontakt',
    content: (
      <div className="flex flex-col gap-4">
        <p className="text-[14px] text-[#888]">030 123456</p>
        <p className="text-[14px] text-[#888]">info@smoke-gold.de</p>
        <p className="text-[12px] text-[#555]">@smoke.and.gold</p>
        <div className="flex gap-3 mt-1">
          <a href="tel:030123456"
            className="flex items-center gap-2 px-4 py-2 text-[9px] tracking-[0.3em] uppercase font-medium text-[#080808] transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(to right, #c9a84c, #e8c96a)' }}>
            Anrufen
          </a>
          <a href="https://instagram.com/smoke.and.gold" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-[9px] tracking-[0.3em] uppercase text-[#c9a84c] transition-all"
            style={{ border: '1px solid rgba(201,168,76,0.4)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#c9a84c'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'}>
            Instagram
          </a>
        </div>
      </div>
    ),
  },
]

function OpeningHours() {
  const open = isOpen()
  const hours = [
    { days: 'Mo – Do', time: '16:00 – 02:00' },
    { days: 'Fr – Sa', time: '16:00 – 04:00' },
    { days: 'So', time: '16:00 – 01:00' },
  ]

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 mb-1">
        <motion.div
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-2 h-2 rounded-full"
          style={{ background: open ? '#22c55e' : '#ef4444' }}
        />
        <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: open ? '#22c55e' : '#ef4444' }}>
          {open ? 'Jetzt geöffnet' : 'Aktuell geschlossen'}
        </span>
      </div>
      {hours.map(h => (
        <div key={h.days} className="flex justify-between items-center">
          <span className="text-[12px] text-[#555]">{h.days}</span>
          <span className="text-[12px] text-[#888]">{h.time}</span>
        </div>
      ))}
    </div>
  )
}

export default function Contact() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 100%, rgba(26,15,0,0.5) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <span className="w-16 h-px" style={{ background: 'linear-gradient(to right, transparent, #c9a84c)' }} />
            <span className="text-[9px] tracking-[0.5em] uppercase text-[#c9a84c]/60">Besuchen Sie Uns</span>
            <span className="w-16 h-px" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-[clamp(38px,6vw,80px)] font-light leading-none text-white"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Finden Sie <em className="gold-shimmer not-italic">uns</em>
          </motion.h2>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {contactCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="p-7 group transition-all duration-300"
              style={{
                border: '1px solid rgba(201,168,76,0.15)',
                background: 'rgba(17,17,17,0.8)',
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 40px rgba(201,168,76,0.08)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
            >
              <div className="flex items-center gap-3 mb-5">
                {card.icon}
                <h3
                  className="text-lg font-light text-white"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {card.title}
                </h3>
              </div>
              <div className="w-8 h-px bg-[#c9a84c]/30 mb-5" />
              {card.content}
            </motion.div>
          ))}
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="relative overflow-hidden"
          style={{
            border: '1px solid rgba(201,168,76,0.15)',
            height: 360,
          }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2427.3!2d13.3888599!3d52.5170365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a8512cf0c56dbd%3A0xdb4fd52937f3c4be!2sMusterstra%C3%9Fe%2C%2010115%20Berlin!5e0!3m2!1sde!2sde!4v1620000000000!5m2!1sde!2sde"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.8) saturate(0.6)' }}
            allowFullScreen
            loading="lazy"
            title="Smoke & Gold Location"
          />
          {/* Map overlay frame */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ boxShadow: 'inset 0 0 0 1px rgba(201,168,76,0.15)' }}
          />
        </motion.div>
      </div>
    </section>
  )
}
