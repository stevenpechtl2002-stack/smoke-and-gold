import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SmokeCanvas from './SmokeCanvas'

const menuItems = [
  {
    emoji: '🌹',
    name: 'Rose Garden',
    tag: 'Classic',
    desc: 'Rosen · Minze · Vanille',
    price: 'ab 25€',
    color: 'from-rose-900/20 to-transparent',
  },
  {
    emoji: '🌊',
    name: 'Ocean Breeze',
    tag: 'Fresh',
    desc: 'Wassermelone · Minze · Eis',
    price: 'ab 25€',
    color: 'from-cyan-900/20 to-transparent',
  },
  {
    emoji: '🔥',
    name: 'Desert Storm',
    tag: 'Intense',
    desc: 'Doppelter Apfel · Zimt',
    price: 'ab 28€',
    color: 'from-orange-900/20 to-transparent',
  },
  {
    emoji: '🍋',
    name: 'Citrus Fusion',
    tag: 'Light',
    desc: 'Zitrone · Orange · Minze',
    price: 'ab 25€',
    color: 'from-yellow-900/20 to-transparent',
  },
  {
    emoji: '👑',
    name: 'Royal Mix',
    tag: 'Premium',
    desc: 'Spezial Tabak · Gold Mundstück',
    price: 'ab 45€',
    color: 'from-[#c9a84c]/20 to-transparent',
    featured: true,
  },
  {
    emoji: '✨',
    name: "Chef's Special",
    tag: 'Geheim',
    desc: 'Fragen Sie uns',
    price: 'Preis auf Anfrage',
    color: 'from-purple-900/20 to-transparent',
  },
]

export default function Menu() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="menu" ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
      <SmokeCanvas particleCount={15} />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <span className="w-16 h-px" style={{ background: 'linear-gradient(to right, transparent, #c9a84c)' }} />
            <span className="text-[9px] tracking-[0.5em] uppercase text-[#c9a84c]/60">Die Auswahl</span>
            <span className="w-16 h-px" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-[clamp(42px,7vw,88px)] font-light leading-none text-white"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Unsere <em className="gold-shimmer not-italic">Kreationen</em>
          </motion.h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {menuItems.map((item, i) => (
            <MenuCard key={item.name} item={item} i={i} inView={inView} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 text-[12px] tracking-[0.2em] text-[#555] uppercase"
        >
          Alle Kreationen können angepasst werden · Saisonale Specials auf Anfrage
        </motion.p>
      </div>
    </section>
  )
}

function MenuCard({ item, i, inView }) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20
    card.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) translateZ(10px)`
  }

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0)'
    }
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden group ${item.featured ? 'md:col-span-1' : ''}`}
      style={{
        background: '#111',
        border: item.featured ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(255,255,255,0.05)',
        transition: 'transform 0.15s ease, box-shadow 0.3s ease',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 60px rgba(201,168,76,0.08)',
          background: `radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.06), transparent 70%)`,
        }}
      />

      {/* Featured badge */}
      {item.featured && (
        <div className="absolute top-0 right-0 px-4 py-1.5 text-[8px] tracking-[0.4em] uppercase font-medium"
          style={{ background: 'linear-gradient(to right, #c9a84c, #e8c96a)', color: '#080808' }}>
          Premium
        </div>
      )}

      {/* Mini smoke particles */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        {[...Array(3)].map((_, j) => (
          <motion.div
            key={j}
            animate={{
              y: [0, -40, -80],
              x: [(j - 1) * 10, (j - 1) * 15 + Math.sin(j) * 5, (j - 1) * 20],
              opacity: [0, 0.4, 0],
              scale: [0.5, 1.5, 2],
            }}
            transition={{ duration: 2, repeat: Infinity, delay: j * 0.5 }}
            className="absolute bottom-4 rounded-full"
            style={{
              left: `${30 + j * 20}%`,
              width: 8,
              height: 8,
              background: 'radial-gradient(circle, rgba(201,168,76,0.3), transparent)',
            }}
          />
        ))}
      </div>

      <div className="relative p-7 flex flex-col gap-4">
        {/* Emoji + Tag */}
        <div className="flex items-center justify-between">
          <span className="text-3xl">{item.emoji}</span>
          <span
            className="text-[8px] tracking-[0.3em] uppercase px-3 py-1"
            style={{
              border: '1px solid rgba(201,168,76,0.2)',
              color: '#c9a84c',
            }}
          >
            {item.tag}
          </span>
        </div>

        {/* Name */}
        <h3
          className="text-2xl font-light text-white group-hover:text-[#c9a84c] transition-colors duration-300"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          {item.name}
        </h3>

        {/* Divider */}
        <div className="w-8 h-px bg-[#c9a84c]/30 group-hover:w-16 group-hover:bg-[#c9a84c]/60 transition-all duration-500" />

        {/* Description */}
        <p className="text-[12px] tracking-[0.1em] text-[#666]">{item.desc}</p>

        {/* Price */}
        <div className="flex items-end justify-between mt-2">
          <span
            className="text-xl font-light"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#c9a84c' }}
          >
            {item.price}
          </span>
          <motion.div
            className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#c9a84c]/0 group-hover:text-[#c9a84c]/60 transition-all duration-300"
          >
            Auswählen →
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
