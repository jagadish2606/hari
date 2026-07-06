import { motion } from 'framer-motion'
import { BLESSINGS } from '@/constants'
import SectionHeading from './ui/SectionHeading'

export default function Blessings() {
  return (
    <section className="relative py-24 bg-rose-50" aria-label="Family blessings">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading eyebrow="With Gratitude" title="Family Blessings" />

        <div className="mt-16 grid sm:grid-cols-3 gap-8">
          {BLESSINGS.map((b, i) => (
            <motion.div
              key={b.type}
              className="bg-white rounded-2xl p-8 text-center shadow-sm shadow-rose-100"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <p className="text-xs tracking-widest uppercase text-rose-400">{b.type}</p>
              <p className="font-serif text-lg text-stone-800 mt-3">{b.names.join(', ')}</p>
              <p className="text-stone-500 text-sm mt-4 italic">{b.message}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
