import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { EVENT } from '@/constants'
import { getCountdown, pad } from '@/utils'
import SectionHeading from './ui/SectionHeading'

const UNITS: { key: 'days' | 'hours' | 'minutes' | 'seconds'; label: string }[] = [
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hours' },
  { key: 'minutes', label: 'Minutes' },
  { key: 'seconds', label: 'Seconds' },
]

export default function Countdown() {
  const [time, setTime] = useState(() => getCountdown(EVENT.date))

  useEffect(() => {
    const interval = setInterval(() => setTime(getCountdown(EVENT.date)), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative py-24 bg-white" aria-label="Countdown">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <SectionHeading eyebrow="Almost There" title="Counting Down the Days" />

        {time.isPast ? (
          <p className="mt-12 font-serif text-3xl text-rose-500">The celebration has begun! 🌹</p>
        ) : (
          <div className="mt-12 flex justify-center gap-4 sm:gap-8">
            {UNITS.map(({ key, label }, i) => (
              <motion.div
                key={key}
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center shadow-sm shadow-rose-100">
                  <span className="font-serif text-2xl sm:text-4xl text-rose-500">{pad(time[key])}</span>
                </div>
                <span className="mt-2 text-xs sm:text-sm tracking-widest uppercase text-stone-400">{label}</span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
