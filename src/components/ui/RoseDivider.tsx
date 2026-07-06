export default function RoseDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-rose-300" />
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <g opacity="0.85">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="14"
              cy="14"
              rx="4"
              ry="9"
              fill="#E8A0A8"
              transform={`rotate(${deg}, 14, 14) translate(0, -6)`}
            />
          ))}
          <circle cx="14" cy="14" r="4" fill="#C9748A" />
        </g>
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-rose-300" />
    </div>
  )
}
