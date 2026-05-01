import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SmokeCanvas from './SmokeCanvas'

const navLinks = ['Hero', 'Atmosphäre', 'Menü', 'Über Uns', 'Events']
const navIds = ['', 'atmosphere', 'menu', 'about', 'events']

const menuLinks = ['Rose Garden', 'Ocean Breeze', 'Desert Storm', 'Citrus Fusion', 'Royal Mix']

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/smoke.and.gold',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
  },
  {
    name: 'Google',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
    ),
  },
]

export default function Footer() {
  const footerRef = useRef(null)
  const inView = useInView(footerRef, { once: true })

  const scrollTo = (id) => {
    if (!id) window.scrollTo({ top: 0, behavior: 'smooth' })
    else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer ref={footerRef} className="relative overflow-hidden pt-20 pb-10 px-6">
      <SmokeCanvas particleCount={12} />

      {/* Top gold divider */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, #c9a84c, transparent)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Logo Column */}
          <div className="md:col-span-1">
            <button
              onClick={() => scrollTo('')}
              className="flex flex-col leading-none mb-4"
            >
              <span
                className="gold-shimmer text-3xl font-medium tracking-[0.1em] uppercase"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Smoke & Gold
              </span>
            </button>
            <p className="text-[12px] leading-relaxed text-[#444] font-light italic mt-2 mb-6"
               style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              "Eine Erfahrung die bleibt"
            </p>
            <div className="flex gap-3">
              {socialLinks.map(link => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center transition-all duration-300 text-[#555] hover:text-[#c9a84c]"
                  style={{ border: '1px solid rgba(255,255,255,0.05)' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[9px] tracking-[0.4em] uppercase text-[#c9a84c]/60 mb-6">Navigation</h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link, i) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(navIds[i])}
                    className="text-[12px] text-[#555] hover:text-[#c9a84c] transition-colors duration-300 tracking-wide"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu */}
          <div>
            <h4 className="text-[9px] tracking-[0.4em] uppercase text-[#c9a84c]/60 mb-6">Menü</h4>
            <ul className="flex flex-col gap-3">
              {menuLinks.map(link => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo('menu')}
                    className="text-[12px] text-[#555] hover:text-[#c9a84c] transition-colors duration-300 tracking-wide"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[9px] tracking-[0.4em] uppercase text-[#c9a84c]/60 mb-6">Kontakt</h4>
            <ul className="flex flex-col gap-3">
              <li className="text-[12px] text-[#555]">Musterstraße 1, 10115 Berlin</li>
              <li>
                <a href="tel:030123456" className="text-[12px] text-[#555] hover:text-[#c9a84c] transition-colors">030 123456</a>
              </li>
              <li>
                <a href="mailto:info@smoke-gold.de" className="text-[12px] text-[#555] hover:text-[#c9a84c] transition-colors">info@smoke-gold.de</a>
              </li>
              <li className="text-[12px] text-[#444] mt-2">
                Mo-Do: 16 – 02 Uhr<br />
                Fr-Sa: 16 – 04 Uhr<br />
                So: 16 – 01 Uhr
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="w-full h-px mb-8" style={{ background: 'rgba(255,255,255,0.04)' }} />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-[#333] tracking-wider">
            © 2025 Smoke & Gold — Alle Rechte vorbehalten
          </p>
          <div className="flex gap-6">
            {['Impressum', 'Datenschutz', 'AGB'].map(link => (
              <a
                key={link}
                href="#"
                className="text-[10px] text-[#333] hover:text-[#c9a84c] transition-colors tracking-wider"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
