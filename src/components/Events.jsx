import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const packages = [
  {
    name: 'Standard Tisch',
    price: 'kostenlos',
    desc: 'Perfekt für entspannte Abende',
    features: ['Bis 4 Personen', '1 Shisha inklusive', 'Getränke nach Karte', 'Standard Platzierung'],
    cta: 'Jetzt reservieren',
    featured: false,
  },
  {
    name: 'VIP Lounge',
    price: 'ab 150€',
    desc: 'Das besondere Erlebnis',
    features: ['Bis 6 Personen', '2 Shishas inklusive', 'Flasche nach Wahl', 'Eigener Service', 'Premium Platzierung'],
    cta: 'VIP buchen',
    featured: true,
  },
  {
    name: 'Private Event',
    price: 'auf Anfrage',
    desc: 'Ihre ganz persönliche Feier',
    features: ['Komplette Bar mieten', 'DJ möglich', 'Catering möglich', 'Individuell planbar', 'Dedizierter Event-Manager'],
    cta: 'Anfrage senden',
    featured: false,
  },
]

export default function Events() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    name: '', date: '', time: '', guests: '', package: 'Standard', wishes: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="events" ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 100% 50%, rgba(26,15,0,0.6) 0%, transparent 60%)',
        }}
      />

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
            <span className="text-[9px] tracking-[0.5em] uppercase text-[#c9a84c]/60">Reservierungen</span>
            <span className="w-16 h-px" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-[clamp(38px,6vw,80px)] font-light leading-none text-white"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Reserviere deinen <em className="gold-shimmer not-italic">Abend</em>
          </motion.h2>
        </div>

        {/* Packages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
          {packages.map((pkg, i) => (
            <PackageCard key={pkg.name} pkg={pkg} i={i} inView={inView} />
          ))}
        </div>

        {/* Reservation Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="max-w-2xl mx-auto"
        >
          <div
            className="p-8 md:p-12"
            style={{
              border: '1px solid rgba(201,168,76,0.15)',
              background: 'rgba(26,15,0,0.3)',
            }}
          >
            <h3
              className="text-2xl font-light text-white mb-8 text-center"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Ihre Reservierung
            </h3>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="text-4xl mb-4">✨</div>
                <p className="text-[#c9a84c] text-lg" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                  Vielen Dank! Wir bestätigen Ihre Reservierung in Kürze.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { field: 'name', label: 'Name', type: 'text', placeholder: 'Ihr Name', full: false },
                  { field: 'date', label: 'Datum', type: 'date', placeholder: '', full: false },
                  { field: 'time', label: 'Uhrzeit', type: 'time', placeholder: '', full: false },
                  { field: 'guests', label: 'Personen', type: 'number', placeholder: '2', full: false },
                ].map(({ field, label, type, placeholder, full }) => (
                  <div key={field} className={full ? 'md:col-span-2' : ''}>
                    <label className="block text-[9px] tracking-[0.3em] uppercase text-[#555] mb-2">{label}</label>
                    <input
                      type={type}
                      placeholder={placeholder}
                      value={formData[field]}
                      onChange={e => setFormData({ ...formData, [field]: e.target.value })}
                      className="w-full px-4 py-3 text-[13px] text-white outline-none transition-all duration-300 focus:border-[#c9a84c]"
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        colorScheme: 'dark',
                      }}
                    />
                  </div>
                ))}

                {/* Package Select */}
                <div className="md:col-span-2">
                  <label className="block text-[9px] tracking-[0.3em] uppercase text-[#555] mb-2">Paket</label>
                  <select
                    value={formData.package}
                    onChange={e => setFormData({ ...formData, package: e.target.value })}
                    className="w-full px-4 py-3 text-[13px] text-white outline-none"
                    style={{ background: '#111', border: '1px solid rgba(255,255,255,0.08)', colorScheme: 'dark' }}
                  >
                    <option>Standard Tisch</option>
                    <option>VIP Lounge</option>
                    <option>Private Event</option>
                  </select>
                </div>

                {/* Wishes */}
                <div className="md:col-span-2">
                  <label className="block text-[9px] tracking-[0.3em] uppercase text-[#555] mb-2">Besondere Wünsche</label>
                  <textarea
                    placeholder="Geburtstag, Überraschungen, besondere Wünsche..."
                    value={formData.wishes}
                    onChange={e => setFormData({ ...formData, wishes: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 text-[13px] text-white outline-none resize-none"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
                  />
                </div>

                {/* Submit */}
                <div className="md:col-span-2">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(201,168,76,0.4)' }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 text-[11px] tracking-[0.3em] uppercase font-medium text-[#080808] transition-all duration-300"
                    style={{ background: 'linear-gradient(to right, #c9a84c, #e8c96a)' }}
                  >
                    Reservierung anfragen
                  </motion.button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function PackageCard({ pkg, i, inView }) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14
    card.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) translateZ(8px)`
  }

  const handleMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = ''
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: i * 0.12 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col group"
      style={{
        background: pkg.featured ? 'rgba(26,15,0,0.6)' : 'rgba(17,17,17,0.8)',
        border: pkg.featured ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(255,255,255,0.05)',
        boxShadow: pkg.featured ? '0 0 40px rgba(201,168,76,0.1)' : 'none',
        transition: 'transform 0.15s ease',
        transformStyle: 'preserve-3d',
      }}
    >
      {pkg.featured && (
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{ background: 'linear-gradient(to right, transparent, #c9a84c, transparent)' }}
        />
      )}

      <div className="p-8 flex flex-col flex-grow">
        {pkg.featured && (
          <div className="text-[8px] tracking-[0.4em] uppercase text-[#c9a84c] mb-4">Beliebt</div>
        )}

        <h3
          className="text-2xl font-light text-white mb-2"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          {pkg.name}
        </h3>
        <p className="text-[11px] text-[#555] mb-5">{pkg.desc}</p>

        <div
          className="text-3xl font-light mb-8"
          style={{ fontFamily: 'Cormorant Garamond, serif', color: '#c9a84c' }}
        >
          {pkg.price}
        </div>

        <ul className="flex flex-col gap-3 mb-8 flex-grow">
          {pkg.features.map(f => (
            <li key={f} className="flex items-center gap-3 text-[12px] text-[#666]">
              <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#c9a84c' }} />
              {f}
            </li>
          ))}
        </ul>

        <button
          className="w-full py-3 text-[10px] tracking-[0.25em] uppercase font-medium transition-all duration-300"
          style={pkg.featured ? {
            background: 'linear-gradient(to right, #c9a84c, #e8c96a)',
            color: '#080808',
          } : {
            border: '1px solid rgba(201,168,76,0.3)',
            color: '#c9a84c',
          }}
          onMouseEnter={e => !pkg.featured && (e.target.style.borderColor = 'rgba(201,168,76,0.8)')}
          onMouseLeave={e => !pkg.featured && (e.target.style.borderColor = 'rgba(201,168,76,0.3)')}
          onClick={() => document.getElementById('events').scrollIntoView({ behavior: 'smooth' })}
        >
          {pkg.cta}
        </button>
      </div>
    </motion.div>
  )
}
