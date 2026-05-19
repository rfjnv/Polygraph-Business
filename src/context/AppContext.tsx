import { createContext, useContext, useState, useEffect, useMemo, type ReactNode } from 'react'
import type { Locale, Theme } from '../types'

type AppContextValue = {
  locale: Locale
  setLocale: (l: Locale) => void
  theme: Theme
  setTheme: (t: Theme) => void
}

const AppContext = createContext<AppContextValue | null>(null)

export const supportedLocales: Locale[] = ['ru', 'uz', 'en']
export const localeNames: Record<Locale, string> = { ru: 'RU', uz: 'UZ', en: 'EN' }

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  const saved = window.localStorage.getItem('forma-print-theme')
  if (saved === 'dark' || saved === 'light') return saved
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'ru'
  const saved = window.localStorage.getItem('forma-print-locale')
  if (saved && supportedLocales.includes(saved as Locale)) return saved as Locale
  const browser = window.navigator.language.slice(0, 2).toLowerCase()
  if (supportedLocales.includes(browser as Locale)) return browser as Locale
  return 'ru'
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale)
  const [theme, setThemeState] = useState<Theme>(getInitialTheme)

  const setLocale = (l: Locale) => {
    setLocaleState(l)
    window.localStorage.setItem('forma-print-locale', l)
    document.documentElement.lang = l
  }

  const setTheme = (t: Theme) => {
    setThemeState(t)
    window.localStorage.setItem('forma-print-theme', t)
    document.documentElement.dataset.theme = t
    const tag = document.querySelector('meta[name="theme-color"]')
    if (tag) tag.setAttribute('content', t === 'light' ? '#f5f7fb' : '#06080d')
  }

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const value = useMemo(() => ({ locale, setLocale, theme, setTheme }), [locale, theme])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
