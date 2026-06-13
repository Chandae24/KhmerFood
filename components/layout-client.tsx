'use client'

import Header from '@/components/header'
import { ReactNode } from 'react'

export default function LayoutClient({ children, user }: { children: ReactNode, user?: any }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header user={user} />
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}
