'use client'

import { useTheme } from '@/contexts/theme-context'
import { Button } from '@/components/ui/button'
import { Palette, Check } from 'lucide-react'
import { useState } from 'react'

const themeColors = [
  { name: 'Blue', value: 'blue', color: '#3b82f6' },
  { name: 'Orange', value: 'orange', color: '#f97316' },
  { name: 'Green', value: 'green', color: '#22c55e' },
  { name: 'Purple', value: 'purple', color: '#a855f7' },
  { name: 'Red', value: 'red', color: '#ef4444' },
  { name: 'Pink', value: 'pink', color: '#ec4899' },
  { name: 'Cyan', value: 'cyan', color: '#06b6d4' },
  { name: 'Yellow', value: 'yellow', color: '#eab308' },
] as const

export function ThemeSelector() {
  const { themeColor, setThemeColor } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="border-primary/30 hover:bg-primary/10 hover:border-primary/50 bg-transparent"
      >
        <Palette className="w-4 h-4 mr-2" />
        Theme
      </Button>
      
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Theme Selector Panel */}
          <div className="absolute top-full right-0 mt-2 z-50 glass-card p-4 rounded-xl min-w-[200px]">
            <h3 className="text-sm font-semibold text-foreground mb-3">Choose Theme Color</h3>
            <div className="grid grid-cols-4 gap-2">
              {themeColors.map((theme) => (
                <button
                  key={theme.value}
                  onClick={() => {
                    setThemeColor(theme.value)
                    setIsOpen(false)
                  }}
                  className="relative w-8 h-8 rounded-full border-2 transition-all duration-200 hover:scale-110"
                  style={{
                    backgroundColor: theme.color,
                    borderColor: themeColor === theme.value ? theme.color : 'transparent',
                    boxShadow: themeColor === theme.value 
                      ? `0 0 0 2px ${theme.color}40, 0 0 10px ${theme.color}60` 
                      : 'none'
                  }}
                  title={theme.name}
                >
                  {themeColor === theme.value && (
                    <Check className="w-4 h-4 text-white absolute inset-0 m-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
