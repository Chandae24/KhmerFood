'use client'

import { useLanguage } from '@/lib/language-context'
import { useTheme } from '@/lib/theme-context'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function LanguageThemeSwitcher() {
  const { language, setLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="flex items-center gap-2">
      {/* Language Switcher */}
      <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
        <Button
          variant={language === 'en' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setLanguage('en')}
          className="h-8 px-3 text-xs font-medium"
        >
          EN
        </Button>
        <Button
          variant={language === 'kh' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setLanguage('kh')}
          className="h-8 px-3 text-xs font-medium"
        >
          ខ្មែរ
        </Button>
      </div>

      {/* Theme Switcher */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        className="w-10 h-10 rounded-lg"
        title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
      >
        {theme === 'dark' ? (
          <Sun className="w-5 h-5" />
        ) : (
          <Moon className="w-5 h-5" />
        )}
      </Button>
    </div>
  )
}
