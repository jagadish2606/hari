import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import coupleBouquet from '@/assets/photos/couple-bouquet.jpeg'
import coupleTemple from '@/assets/photos/couple-temple.jpeg'
import SectionHeading from './ui/SectionHeading'

const PHOTOS = [
  { id: 1, src: coupleBouquet, caption: 'Roses and radiant smiles', aspect: 'aspect-[3/4]' },
  { id: 2, src: coupleTemple, caption: 'A moment by the temple', aspect: 'aspect-[3/4]' },
]

export default function Gallery() {
  const [active, setActive] = useState<(typeof PHOTOS)[number] | null>(null)

  return (
    <section id="gallery" className="relative py-24 bg-rose-50" aria-label="Photo gallery">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading eyebrow="Moments" title="Our Favorite Frames" subtitle="A glimpse into our journey together" />

        <div className="mt-16 grid sm:grid-cols-2 gap-6 max-w-xl mx-auto">
          {PHOTOS.map((photo, i) => (
            <motion.button
              key={photo.id}
              className={`group relative rounded-2xl overflow-hidden shadow-lg shadow-rose-200/50 ${photo.aspect}`}
              onClick={() => setActive(photo)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              aria-label={`View photo: ${photo.caption}`}
            >
              <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <p className="text-white text-sm italic font-serif">{photo.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="relative max-w-lg w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={active.src} alt={active.caption} className="w-full rounded-2xl shadow-2xl" />
              <p className="text-center text-white/90 italic font-serif mt-4">{active.caption}</p>
              <button
                className="absolute -top-4 -right-4 w-9 h-9 rounded-full bg-white text-rose-500 flex items-center justify-center shadow-lg"
                onClick={() => setActive(null)}
                aria-label="Close"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
