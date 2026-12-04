'use client'

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from 'react'
import { loadThemePreference, saveThemePreference, THEME_KEY, ThemePreference } from '@/lib/local-store'

// Matches --background in globals.css, for the browser UI (address bar, PWA title bar)
const THEME_COLORS: Record<ThemePreference, string> = {
  light: '#ffffff',
  dark: '#171b24',
}

/**
 * Runs in <head> before first paint so a dark-mode user never sees a white flash.
 * Keep the logic in step with resolveTheme() below.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}if(t==='dark'){document.documentElement.classList.add('dark')}document.documentElement.style.colorScheme=t}catch(e){}})()`

function systemTheme(): ThemePreference {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function resolveTheme(): ThemePreference {
  return loadThemePreference() ?? systemTheme()
}

function applyTheme(theme: ThemePreference) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme])
}

interface ThemeContextType {
  theme: ThemePreference
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  // The server can't know the theme; the init script has already set the class,
  // and this state catches up on mount.
  const [theme, setTheme] = useState<ThemePreference>('light')

  useEffect(() => {
    const initial = resolveTheme()
    setTheme(initial)
    applyTheme(initial)

    // Follow the system setting until the user picks a theme explicitly
    let media: MediaQueryList
    try {
      media = window.matchMedia('(prefers-color-scheme: dark)')
    } catch {
      return
    }
    const onSystemChange = () => {
      if (loadThemePreference() !== null) return
      const next = systemTheme()
      setTheme(next)
      applyTheme(next)
    }
    media.addEventListener('change', onSystemChange)
    return () => media.removeEventListener('change', onSystemChange)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next: ThemePreference = prev === 'dark' ? 'light' : 'dark'
      saveThemePreference(next)
      applyTheme(next)
      return next
    })
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
