'use client'

import Hero from '@/components/hero'
import MenuSection from '@/components/menu-section'
import Footer from '@/components/footer'

export default function HomeClient({
  products,
  categories,
  isAuthenticated,
}: {
  products: any[]
  categories: string[]
  isAuthenticated: boolean
}) {
  return (
    <>
      <Hero />
      <MenuSection
        products={products}
        categories={categories}
        isAuthenticated={isAuthenticated}
      />
      <Footer />
    </>
  )
}
