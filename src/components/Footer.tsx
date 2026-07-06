import { COUPLE, EVENT } from '@/constants'
import RoseDivider from './ui/RoseDivider'

export default function Footer() {
  return (
    <footer className="relative py-16 bg-white text-center" aria-label="Footer">
      <div className="max-w-2xl mx-auto px-6">
        <p className="font-serif text-2xl text-stone-800">
          {COUPLE.bride.name} &amp; {COUPLE.groom.name}
        </p>
        <RoseDivider className="my-6" />
        <p className="text-stone-500 italic">
          "Like the lotus that blooms in still water, their love has blossomed in grace."
        </p>
        <p className="mt-6 text-sm text-stone-400 tracking-wide">
          {EVENT.displayDate} &middot; {EVENT.venue.fullAddress}
        </p>
        <p className="mt-2 text-xs text-stone-300 tracking-wide">
          With love, hosted by {EVENT.hosts}
        </p>
      </div>
    </footer>
  )
}
