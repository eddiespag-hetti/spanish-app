import { createContext, useContext, useState, type ReactNode } from 'react'
import { readJson, writeJson } from '../storage/localStorageKeys'

const SETTINGS_KEY = 'aprende:settings'

interface Settings {
  soundEnabled: boolean
}

const DEFAULT_SETTINGS: Settings = { soundEnabled: true }

interface SettingsContextValue extends Settings {
  toggleSound: () => void
}

const SettingsContext = createContext<SettingsContextValue | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(() => ({
    ...DEFAULT_SETTINGS,
    ...readJson(SETTINGS_KEY, DEFAULT_SETTINGS),
  }))

  function toggleSound() {
    setSettings((prev) => {
      const next = { ...prev, soundEnabled: !prev.soundEnabled }
      writeJson(SETTINGS_KEY, next)
      return next
    })
  }

  return (
    <SettingsContext.Provider value={{ ...settings, toggleSound }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used within a SettingsProvider')
  return ctx
}
