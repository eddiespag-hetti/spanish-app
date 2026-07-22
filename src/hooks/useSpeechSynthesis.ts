import { useCallback, useEffect, useState } from 'react'

export function useSpeechSynthesis() {
  const [supported, setSupported] = useState(false)

  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setSupported(false)
      return
    }
    function checkVoices() {
      const voices = window.speechSynthesis.getVoices()
      const hasSpanish = voices.some((v) => v.lang.toLowerCase().startsWith('es'))
      setSupported(hasSpanish)
    }
    checkVoices()
    window.speechSynthesis.addEventListener('voiceschanged', checkVoices)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', checkVoices)
  }, [])

  const speak = useCallback((text: string, lang = 'es-ES') => {
    if (!('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    window.speechSynthesis.speak(utterance)
  }, [])

  return { supported, speak }
}
