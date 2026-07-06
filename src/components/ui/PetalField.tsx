import { useMemo } from 'react'
import { motion } from 'framer-motion'

function random(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

interface PetalFieldProps {
  count?: number
  className?: string
}

export default function PetalField({ count = 14, className = '' }: PetalFieldProps) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: random(2, 98),
        size: random(10, 20),
        duration: random(14, 26),
        delay: random(0, 12),
        sway: random(-60, 60),
        rotateEnd: random(180, 540),
        startY: random(-15, 0),
      })),
    [count]
  )

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{ left: `${p.x}%`, top: `${p.startY}%` }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, p.sway * 0.5, p.sway],
            rotate: [0, p.rotateEnd],
            opacity: [0, 0.7, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
            times: [0, 0.15, 0.85, 1],
          }}
        >
          <svg width={p.size} height={p.size} viewBox="0 0 20 20" fill="none">
            <path
              d="M10 1 C14 4, 19 8, 10 19 C1 8, 6 4, 10 1 Z"
              fill="#EFB4BC"
              opacity="0.75"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}
