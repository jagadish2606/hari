import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react'
import tumTum from '@/assets/audio/Tum_Tum.mp3'

interface AudioContextValue {
  isMuted: boolean
  toggleMute: () => void
}

const AudioCtx = createContext<AudioContextValue | null>(null)

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState(false)
  const mutedRef = useRef(false)
  const musicRef = useRef<HTMLAudioElement | null>(null)

  const toggleMute = useCallback(() => {
    setIsMuted(prev => {
      const nextMuted = !prev
      mutedRef.current = nextMuted
      const music = musicRef.current
      if (music) {
        if (nextMuted) {
          music.pause()
        } else {
          music.play().catch(() => {})
        }
      }
      return nextMuted
    })
  }, [])

  // Try to autoplay as soon as the app loads. Browsers commonly block
  // unmuted autoplay without a user gesture, so also start on first
  // click/keypress as a fallback.
  useEffect(() => {
    const startMusic = () => {
      if (!mutedRef.current) {
        musicRef.current?.play().catch(() => {})
      }
    }
    startMusic()
    document.addEventListener('pointerdown', startMusic, { once: true })
    document.addEventListener('keydown', startMusic, { once: true })
    return () => {
      document.removeEventListener('pointerdown', startMusic)
      document.removeEventListener('keydown', startMusic)
    }
  }, [])

  return (
    <AudioCtx.Provider value={{ isMuted, toggleMute }}>
      {children}
      <audio ref={musicRef} src={tumTum} loop preload="auto" autoPlay />
    </AudioCtx.Provider>
  )
}

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioCtx)
  if (!ctx) throw new Error('useAudio must be used within AudioProvider')
  return ctx
}
