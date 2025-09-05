'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export type ThemeColor = 'blue' | 'orange' | 'green' | 'purple' | 'red' | 'pink' | 'cyan' | 'yellow'

interface ThemeContextType {
  themeColor: ThemeColor
  setThemeColor: (color: ThemeColor) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

interface ThemeProviderProps {
  children: React.ReactNode
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [themeColor, setThemeColor] = useState<ThemeColor>('blue')

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('eventSphere-theme-color') as ThemeColor
    if (savedTheme && ['blue', 'orange', 'green', 'purple', 'red', 'pink', 'cyan', 'yellow'].includes(savedTheme)) {
      setThemeColor(savedTheme)
    }
  }, [])

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('eventSphere-theme-color', themeColor)
    applyThemeToDocument(themeColor)
  }, [themeColor])

  const applyThemeToDocument = (color: ThemeColor) => {
    const root = document.documentElement
    
    // Define color schemes for each theme
    const colorSchemes = {
      blue: {
        primary: 'oklch(0.55 0.25 240)',
        primaryLight: 'oklch(0.65 0.28 220)',
        accent: 'oklch(0.6 0.2 200)',
        neon: '#3b82f6',
        neonSecondary: '#1d4ed8'
      },
      orange: {
        primary: 'oklch(0.65 0.15 45)',
        primaryLight: 'oklch(0.75 0.18 35)',
        accent: 'oklch(0.68 0.2 35)',
        neon: '#f97316',
        neonSecondary: '#ea580c'
      },
      green: {
        primary: 'oklch(0.6 0.2 140)',
        primaryLight: 'oklch(0.7 0.22 120)',
        accent: 'oklch(0.65 0.18 130)',
        neon: '#22c55e',
        neonSecondary: '#16a34a'
      },
      purple: {
        primary: 'oklch(0.55 0.25 300)',
        primaryLight: 'oklch(0.65 0.28 280)',
        accent: 'oklch(0.6 0.2 290)',
        neon: '#a855f7',
        neonSecondary: '#9333ea'
      },
      red: {
        primary: 'oklch(0.55 0.25 25)',
        primaryLight: 'oklch(0.65 0.28 15)',
        accent: 'oklch(0.6 0.2 20)',
        neon: '#ef4444',
        neonSecondary: '#dc2626'
      },
      pink: {
        primary: 'oklch(0.6 0.2 320)',
        primaryLight: 'oklch(0.7 0.22 300)',
        accent: 'oklch(0.65 0.18 310)',
        neon: '#ec4899',
        neonSecondary: '#db2777'
      },
      cyan: {
        primary: 'oklch(0.6 0.2 200)',
        primaryLight: 'oklch(0.7 0.22 180)',
        accent: 'oklch(0.65 0.18 190)',
        neon: '#06b6d4',
        neonSecondary: '#0891b2'
      },
      yellow: {
        primary: 'oklch(0.7 0.2 80)',
        primaryLight: 'oklch(0.8 0.22 70)',
        accent: 'oklch(0.75 0.18 75)',
        neon: '#eab308',
        neonSecondary: '#ca8a04'
      }
    }

    const scheme = colorSchemes[color]
    
    // Apply CSS custom properties
    root.style.setProperty('--theme-primary', scheme.primary)
    root.style.setProperty('--theme-primary-light', scheme.primaryLight)
    root.style.setProperty('--theme-accent', scheme.accent)
    root.style.setProperty('--theme-neon', scheme.neon)
    root.style.setProperty('--theme-neon-secondary', scheme.neonSecondary)
    
    // Update existing CSS variables that use theme colors
    root.style.setProperty('--primary', scheme.primary)
    root.style.setProperty('--accent', scheme.accent)
    root.style.setProperty('--neon-glow', scheme.neon)
    root.style.setProperty('--neon-secondary', scheme.neonSecondary)
  }

  return (
    <ThemeContext.Provider value={{ themeColor, setThemeColor }}>
      {children}
    </ThemeContext.Provider>
  )
}
