import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = ['Atmosphäre', 'Menü', 'Über uns', 'Events', 'Kontakt']
const ids = ['atmosphere', 'menu', 'about', 'events', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: scrolled
            ? 'rgba(8,8,8,0.95)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,168,76,0.1)' : 'none',
        }}
        className="fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 px-6 md:px-12 py-4 flex items-center justify-between"
      >
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex flex-col leading-none group"
        >
          <span
            className="gold-shimmer text-2xl font-medium tracking-[0.15em] uppercase"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Smoke & Gold
          </span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#c9a84c]/50 font-light mt-0.5">
            Premium Shisha Bar
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link, i) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(ids[i])}
                className="text-[11px] tracking-[0.25em] uppercase text-[#888] hover:text-[#c9a84c] transition-colors duration-300 font-light relative group"
              >
                {link}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#c9a84c] group-hover:w-full transition-all duration-300" />
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => scrollTo('events')}
          className="hidden md:flex items-center gap-2 px-5 py-2.5 text-[10px] tracking-[0.25em] uppercase font-medium transition-all duration-300 group"
          style={{
            border: '1px solid rgba(201,168,76,0.4)',
            color: '#c9a84c',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#c9a84c'
            e.currentTarget.style.color = '#080808'
            e.currentTarget.style.boxShadow = '0 0 20px rgba(201,168,76,0.4)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.color = '#c9a84c'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          Reservieren
        </button>

        {/* Mobile Burger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-6 h-px bg-[#c9a84c] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-px bg-[#c9a84c] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-[#c9a84c] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[999] flex flex-col items-center justify-center"
            style={{ background: 'rgba(8,8,8,0.97)', backdropFilter: 'blur(20px)' }}
          >
            <ul className="flex flex-col items-center gap-8">
              {links.map((link, i) => (
                <li key={link}>
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    onClick={() => scrollTo(ids[i])}
                    className="text-3xl tracking-[0.1em] uppercase text-white hover:text-[#c9a84c] transition-colors duration-300"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {link}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
