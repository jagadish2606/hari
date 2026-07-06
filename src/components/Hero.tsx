import { motion } from 'framer-motion'
import coupleBouquet from '@/assets/photos/couple-bouquet.jpeg'
import { COUPLE, EVENT } from '@/constants'
import PetalField from './ui/PetalField'

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-rose-50 via-cream-50 to-white"
      aria-label="Hero"
    >
      <PetalField count={16} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center">
        {/* Photo */}
        <motion.div
          className="relative order-2 md:order-1 mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <div
            className="relative w-64 h-80 md:w-80 md:h-96 rounded-t-full overflow-hidden shadow-2xl shadow-rose-200/60"
            style={{ border: '6px solid white' }}
          >
            <img src={coupleBouquet} alt={`${COUPLE.bride.name} & ${COUPLE.groom.name}`} className="w-full h-full object-cover" style={{ objectPosition: '50% 25%' }} />
          </div>
          {/* Floral accent ring */}
          <svg
            className="absolute -inset-6 -z-10"
            viewBox="0 0 320 380"
            fill="none"
          >
            <ellipse cx="160" cy="190" rx="155" ry="185" stroke="#F3AAB4" strokeWidth="1.5" strokeDasharray="2 8" opacity="0.6" />
          </svg>
        </motion.div>

        {/* Copy */}
        <div className="order-1 md:order-2 text-center md:text-left">
          <motion.p
            className="font-sans text-xs md:text-sm tracking-[0.35em] uppercase text-rose-400 mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            We're Getting Engaged
          </motion.p>
          <motion.h1
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-stone-800 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            {COUPLE.bride.name}
            <span className="block text-rose-400 italic font-normal text-3xl sm:text-4xl md:text-5xl my-2">&amp;</span>
            {COUPLE.groom.name}
          </motion.h1>
          <motion.p
            className="mt-6 text-stone-500 text-lg italic"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            {EVENT.displayDate} &middot; {EVENT.venue.city}
          </motion.p>
          <motion.a
            href="#details"
            className="inline-block mt-8 px-8 py-3 rounded-full bg-rose-500 text-white text-sm tracking-wide shadow-lg shadow-rose-200 hover:bg-rose-600 transition-colors"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            View Details
          </motion.a>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-rose-300"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-rose-300" />
      </motion.div>
    </section>
  )
}
