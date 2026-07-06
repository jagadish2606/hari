import { motion } from 'framer-motion'
import coupleBouquet from '@/assets/photos/couple-bouquet.jpeg'
import { COUPLE } from '@/constants'
import SectionHeading from './ui/SectionHeading'

function PersonCard({
  name,
  tamilName,
  qualification,
  parentLabel,
  father,
  mother,
  focus,
  delay,
}: {
  name: string
  tamilName: string
  qualification: string
  parentLabel: string
  father: string
  mother: string
  focus: 'left' | 'right'
  delay: number
}) {
  return (
    <motion.div
      className="flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.7, delay }}
    >
      <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden shadow-xl shadow-rose-200/50 border-4 border-white">
        {/* The source photo is portrait, so object-fit:cover alone can't crop
            left/right (width already fills the box) — scale + transform-origin
            zooms toward each person instead. */}
        <img
          src={coupleBouquet}
          alt={name}
          className="w-full h-full object-cover"
          style={{
            transform: 'scale(1.8)',
            transformOrigin: focus === 'left' ? '20% 30%' : '80% 30%',
          }}
        />
      </div>
      <h3 className="font-serif text-2xl text-stone-800 mt-5">{name}</h3>
      <p className="text-rose-400 text-sm mt-1">{tamilName}</p>
      <p className="text-stone-400 text-sm mt-1">{qualification}</p>
      <p className="text-stone-500 text-sm mt-3 italic">
        {parentLabel} of {father}
        <br />&amp; {mother}
      </p>
    </motion.div>
  )
}

export default function Couple() {
  return (
    <section id="couple" className="relative py-24 bg-white" aria-label="The couple">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading eyebrow="The Union" title="Our Story, Two Hearts" subtitle="Two souls, one beautiful beginning" />

        <div className="mt-16 grid sm:grid-cols-2 gap-16 sm:gap-8">
          <PersonCard
            name={COUPLE.bride.name}
            tamilName={COUPLE.bride.tamilName}
            qualification={COUPLE.bride.qualification}
            parentLabel="Daughter"
            father={COUPLE.bride.parents.father}
            mother={COUPLE.bride.parents.mother}
            focus="right"
            delay={0.1}
          />
          <PersonCard
            name={COUPLE.groom.name}
            tamilName={COUPLE.groom.tamilName}
            qualification={COUPLE.groom.qualification}
            parentLabel="Son"
            father={COUPLE.groom.parents.father}
            mother={COUPLE.groom.parents.mother}
            focus="left"
            delay={0.3}
          />
        </div>
      </div>
    </section>
  )
}
