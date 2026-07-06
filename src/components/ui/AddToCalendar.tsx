import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiCalendar, FiChevronDown } from 'react-icons/fi'
import { FaApple, FaGoogle } from 'react-icons/fa'
import { EVENT } from '@/constants'
import { googleCalendarUrl, downloadIcsFile, type CalendarEventInput } from '@/utils'

// Aug 31, 2026, 5:00 PM IST -> 11:30 UTC. End set 3 hours later (8:00 PM IST).
const CALENDAR_EVENT: CalendarEventInput = {
  title: `${EVENT.title}: Deepasri & Hariharan`,
  description: 'Join us as we celebrate the engagement of Deepasri & Hariharan.',
  location: EVENT.venue.fullAddress,
  startUtc: '2026-08-31T11:30:00.000Z',
  endUtc: '2026-08-31T14:30:00.000Z',
}

export default function AddToCalendar({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  return (
    <div className={`relative inline-block ${className}`} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rose-500 text-white text-sm tracking-wide shadow-lg shadow-rose-200 hover:bg-rose-600 transition-colors"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <FiCalendar size={16} />
        Add to Calendar
        <FiChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            className="absolute z-20 mt-2 left-1/2 -translate-x-1/2 w-56 bg-white rounded-xl shadow-xl shadow-rose-200/60 border border-rose-100 overflow-hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
          >
            <a
              role="menuitem"
              href={googleCalendarUrl(CALENDAR_EVENT)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-4 py-3 text-sm text-stone-700 hover:bg-rose-50 transition-colors"
              onClick={() => setOpen(false)}
            >
              <FaGoogle className="text-rose-400" size={16} />
              Google / Android
            </a>
            <button
              role="menuitem"
              type="button"
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-stone-700 hover:bg-rose-50 transition-colors text-left"
              onClick={() => {
                downloadIcsFile(CALENDAR_EVENT, 'deepasri-hariharan-engagement.ics')
                setOpen(false)
              }}
            >
              <FaApple className="text-rose-400" size={16} />
              Apple Calendar
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
