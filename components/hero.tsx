'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-primary to-primary/90 text-primary-foreground py-20 px-4 sm:py-32">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <div className="text-6xl sm:text-7xl">🍜</div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Khmer&apos;s Food Restaurant
        </h1>
        <p className="text-lg sm:text-xl opacity-90 max-w-2xl mx-auto">
          Discover authentic Khmer cuisine and order online
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button
            asChild
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base"
          >
            <Link href="#menu">Browse Menu</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground/20 text-base"
          >
            <Link href="/contact">Contact</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
