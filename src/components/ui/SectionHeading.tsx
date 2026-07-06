import { motion } from 'framer-motion'
import RoseDivider from './RoseDivider'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  className?: string
}

export default function SectionHeading({ eyebrow, title, subtitle, className = '' }: SectionHeadingProps) {
  return (
    <motion.div
      className={`text-center ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      {eyebrow && (
        <p className="font-sans text-xs md:text-sm tracking-[0.3em] uppercase text-rose-400 mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl md:text-5xl text-stone-800 font-medium">{title}</h2>
      {subtitle && <p className="mt-3 text-stone-500 text-base md:text-lg italic">{subtitle}</p>}
      <RoseDivider className="mt-6" />
    </motion.div>
  )
}
