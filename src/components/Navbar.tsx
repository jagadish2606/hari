import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { COUPLE } from '@/constants'

const LINKS = [
  { href: '#couple', label: 'Couple' },
  { href: '#details', label: 'Details' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#rsvp', label: 'RSVP' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm shadow-rose-100' : 'bg-transparent'
      }`}
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-serif text-lg text-rose-600 tracking-wide">
          {COUPLE.bride.name[0]}
          <span className="mx-1 text-rose-300">&amp;</span>
          {COUPLE.groom.name[0]}
        </span>
        <ul className="hidden md:flex items-center gap-8 text-sm tracking-wide text-stone-600">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-rose-500 transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  )
}
