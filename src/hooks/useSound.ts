import { useCallback, useRef } from 'react'
import { useSettings } from '../context/SettingsContext'

function playTone(ctx: AudioContext, freq: number, startOffset: number, duration: number) {
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()
  oscillator.type = 'sine'
  oscillator.frequency.value = freq
  gain.gain.setValueAtTime(0.15, ctx.currentTime + startOffset)
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration)
  oscillator.connect(gain)
  gain.connect(ctx.destination)
  oscillator.start(ctx.currentTime + startOffset)
  oscillator.stop(ctx.currentTime + startOffset + duration)
}

export function useSound() {
  const { soundEnabled } = useSettings()
  const ctxRef = useRef<AudioContext | null>(null)

  function getContext(): AudioContext | null {
    if (typeof window === 'undefined' || !window.AudioContext) return null
    if (!ctxRef.current) ctxRef.current = new AudioContext()
    return ctxRef.current
  }

  const playCorrect = useCallback(() => {
    if (!soundEnabled) return
    const ctx = getContext()
    if (!ctx) return
    playTone(ctx, 660, 0, 0.12)
    playTone(ctx, 880, 0.1, 0.15)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [soundEnabled])

  const playIncorrect = useCallback(() => {
    if (!soundEnabled) return
    const ctx = getContext()
    if (!ctx) return
    playTone(ctx, 220, 0, 0.25)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [soundEnabled])

  return { playCorrect, playIncorrect }
}
