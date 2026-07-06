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
        music.muted = nextMuted
        if (!nextMuted) music.play().catch(() => {})
      }
      return nextMuted
    })
  }, [])

  // Start music the instant the app mounts. Browsers universally allow
  // *muted* autoplay, so we start muted and immediately try to unmute —
  // that succeeds in most desktop browsers. Where the unmute itself is
  // blocked (e.g. a fresh mobile visit), the audio keeps playing muted
  // and unmutes on the very first tap/keypress/scroll — so sound starts
  // as early as physically possible without ever needing a click to
  // begin playback itself. It stops automatically when the tab/app closes.
  useEffect(() => {
    const audio = musicRef.current
    if (!audio) return

    audio.muted = true
    const tryUnmute = () => {
      if (!mutedRef.current) audio.muted = false
    }

    audio.play()
      .then(tryUnmute)
      .catch(() => {
        // Even muted autoplay was blocked (rare) — first interaction starts it.
      })

    const onFirstInteraction = () => {
      if (!mutedRef.current) {
        audio.muted = false
        audio.play().catch(() => {})
      }
    }
    const events: (keyof DocumentEventMap)[] = ['pointerdown', 'keydown', 'touchstart', 'scroll']
    events.forEach((evt) => document.addEventListener(evt, onFirstInteraction, { once: true, passive: true }))
    return () => {
      events.forEach((evt) => document.removeEventListener(evt, onFirstInteraction))
    }
  }, [])

  return (
    <AudioCtx.Provider value={{ isMuted, toggleMute }}>
      {children}
      <audio ref={musicRef} src={tumTum} loop preload="auto" autoPlay muted />
    </AudioCtx.Provider>
  )
}

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioCtx)
  if (!ctx) throw new Error('useAudio must be used within AudioProvider')
  return ctx
}
