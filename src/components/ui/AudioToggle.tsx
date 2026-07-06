import { motion } from 'framer-motion'
import { FiMusic, FiVolumeX } from 'react-icons/fi'
import { useAudio } from '@/contexts/AudioContext'

export default function AudioToggle() {
  const { isMuted, toggleMute } = useAudio()

  return (
    <motion.button
      className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-white/80 backdrop-blur-md shadow-lg shadow-rose-200/50 border border-rose-200 flex items-center justify-center text-rose-500 hover:text-rose-600 hover:scale-105 active:scale-95 transition-all"
      onClick={toggleMute}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
      aria-label={isMuted ? 'Unmute music' : 'Mute music'}
    >
      {isMuted ? <FiVolumeX size={18} /> : <FiMusic size={18} />}
    </motion.button>
  )
}
