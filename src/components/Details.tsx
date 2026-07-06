import { motion } from 'framer-motion'
import { FiCalendar, FiClock, FiMapPin } from 'react-icons/fi'
import coupleTemple from '@/assets/photos/couple-temple.jpeg'
import { EVENT } from '@/constants'
import SectionHeading from './ui/SectionHeading'
import AddToCalendar from './ui/AddToCalendar'

const CARDS = [
  { icon: FiCalendar, label: 'Date', value: EVENT.displayDate, sub: EVENT.day },
  { icon: FiClock, label: 'Time', value: EVENT.time, sub: 'Muhurtham begins promptly' },
  { icon: FiMapPin, label: 'Venue', value: EVENT.venue.name, sub: EVENT.venue.city },
]

export default function Details() {
  return (
    <section id="details" className="relative py-24 bg-rose-50" aria-label="Event details">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Save the Date" title="Join Us to Celebrate" subtitle="We would be honored by your presence" />

        <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="relative mx-auto w-full max-w-md"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8 }}
          >
            <div className="rounded-3xl overflow-hidden shadow-xl shadow-rose-200/60 aspect-[4/5]">
              <img src={coupleTemple} alt="Deepasri & Hariharan" className="w-full h-full object-cover" style={{ objectPosition: '50% 30%' }} />
            </div>
          </motion.div>

          <div className="grid gap-6">
            {CARDS.map(({ icon: Icon, label, value, sub }, i) => (
              <motion.div
                key={label}
                className="flex items-start gap-4 bg-white rounded-2xl p-6 shadow-sm shadow-rose-100"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-500 flex items-center justify-center shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-rose-400">{label}</p>
                  <p className="font-serif text-xl text-stone-800 mt-1">{value}</p>
                  <p className="text-stone-500 text-sm mt-0.5">{sub}</p>
                </div>
              </motion.div>
            ))}

            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <a
                href={EVENT.venue.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-rose-300 text-rose-500 text-sm tracking-wide hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-colors w-fit"
              >
                <FiMapPin size={16} />
                View on Map
              </a>
              <AddToCalendar />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
