import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const images = [
  { src: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80', alt: 'Bar Atmosphäre', span: 'col-span-2 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80', alt: 'Cocktail Bar', span: '' },
  { src: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80', alt: 'Shisha Detail', span: '' },
  { src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80', alt: 'Nacht Stimmung', span: '' },
  { src: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&q=80', alt: 'Lounge Bereich', span: 'col-span-2' },
  { src: 'https://images.unsplash.com/photo-1574096079513-d8259312b785?w=600&q=80', alt: 'Premium Shisha', span: '' },
  { src: 'https://images.unsplash.com/photo-1566559532215-6bc74ab2b84c?w=600&q=80', alt: 'Bar Detail', span: '' },
  { src: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=600&q=80', alt: 'Abend Stimmung', span: '' },
  { src: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80', alt: 'Cocktail Close Up', span: '' },
]

export default function Gallery() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="gallery" ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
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
            <span className="text-[9px] tracking-[0.5em] uppercase text-[#c9a84c]/60">Galerie</span>
            <span className="w-16 h-px" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-[clamp(38px,6vw,80px)] font-light leading-none text-white"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Einblicke in unsere <em className="gold-shimmer not-italic">Welt</em>
          </motion.h2>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className={`relative overflow-hidden group cursor-pointer ${img.span}`}
              onClick={() => setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ filter: 'brightness(0.7)' }}
              />

              {/* Hover Overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center"
                style={{ background: 'rgba(201,168,76,0.12)' }}
              >
                <div
                  className="w-10 h-10 border flex items-center justify-center"
                  style={{ borderColor: '#c9a84c' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                  </svg>
                </div>
              </div>

              {/* Gold border on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{ boxShadow: 'inset 0 0 0 1px rgba(201,168,76,0.4)' }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-8"
            style={{ background: 'rgba(8,8,8,0.95)', backdropFilter: 'blur(20px)' }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative max-w-4xl max-h-[80vh]"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={lightbox.src.replace('w=600', 'w=1200').replace('w=800', 'w=1600')}
                alt={lightbox.alt}
                className="w-full h-full object-contain"
                style={{
                  boxShadow: '0 0 80px rgba(201,168,76,0.15)',
                  border: '1px solid rgba(201,168,76,0.2)',
                }}
              />
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center transition-colors"
                style={{ background: 'rgba(8,8,8,0.8)', border: '1px solid rgba(201,168,76,0.3)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
