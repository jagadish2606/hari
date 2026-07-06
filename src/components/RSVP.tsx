import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from './ui/SectionHeading'

export default function RSVP() {
  const [submitted, setSubmitted] = useState(false)
  const [attending, setAttending] = useState<'yes' | 'no'>('yes')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="rsvp" className="relative py-24 bg-white" aria-label="RSVP">
      <div className="max-w-lg mx-auto px-6">
        <SectionHeading eyebrow="Kindly Respond" title="Will You Join Us?" subtitle="Please RSVP by August 15, 2026" />

        <div className="mt-12">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                className="text-center bg-rose-50 rounded-2xl p-10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <p className="text-4xl mb-3">🌹</p>
                <h3 className="font-serif text-2xl text-stone-800">Thank You!</h3>
                <p className="text-stone-500 mt-2">
                  {attending === 'yes'
                    ? "We can't wait to celebrate with you."
                    : "We'll miss you, but thank you for letting us know."}
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="grid gap-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div>
                  <label htmlFor="name" className="block text-sm text-stone-600 mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="name"
                    required
                    type="text"
                    className="w-full rounded-xl border border-rose-200 px-4 py-3 text-stone-700 focus:outline-none focus:ring-2 focus:ring-rose-300"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <span className="block text-sm text-stone-600 mb-1.5">Will you attend?</span>
                  <div className="flex gap-3">
                    {(['yes', 'no'] as const).map((option) => (
                      <button
                        type="button"
                        key={option}
                        onClick={() => setAttending(option)}
                        className={`flex-1 py-3 rounded-xl border text-sm tracking-wide transition-colors ${
                          attending === option
                            ? 'bg-rose-500 border-rose-500 text-white'
                            : 'border-rose-200 text-stone-600 hover:border-rose-400'
                        }`}
                      >
                        {option === 'yes' ? 'Joyfully Accept' : 'Regretfully Decline'}
                      </button>
                    ))}
                  </div>
                </div>

                {attending === 'yes' && (
                  <div>
                    <label htmlFor="guests" className="block text-sm text-stone-600 mb-1.5">
                      Number of Guests
                    </label>
                    <input
                      id="guests"
                      type="number"
                      min={1}
                      defaultValue={1}
                      className="w-full rounded-xl border border-rose-200 px-4 py-3 text-stone-700 focus:outline-none focus:ring-2 focus:ring-rose-300"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-2 py-3 rounded-xl bg-rose-500 text-white tracking-wide shadow-lg shadow-rose-200 hover:bg-rose-600 transition-colors"
                >
                  Send RSVP
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
