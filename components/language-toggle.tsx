'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

export default function LanguageToggle() {
  const [language, setLanguage] = useState<'en' | 'kh'>('en')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('language') as 'en' | 'kh' | null
    if (saved) {
      setLanguage(saved)
    }
  }, [])

  const switchLanguage = (lang: 'en' | 'kh') => {
    setLanguage(lang)
    localStorage.setItem('language', lang)
    // Reload page to apply language changes
    window.location.reload()
  }

  if (!mounted) return null

  return (
    <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
      <Button
        variant={language === 'en' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => switchLanguage('en')}
        className="h-8 px-3 text-xs font-medium"
      >
        EN
      </Button>
      <Button
        variant={language === 'kh' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => switchLanguage('kh')}
        className="h-8 px-3 text-xs font-medium"
      >
        ខ្មែរ
      </Button>
    </div>
  )
}
