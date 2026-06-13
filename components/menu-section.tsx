'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import ProductCard from '@/components/product-card'
import { ShoppingCart } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/cart-context'

export default function MenuSection({
  products,
  categories,
  isAuthenticated,
}: {
  products: any[]
  categories: string[]
  isAuthenticated: boolean
}) {
  const router = useRouter()
  const { addItem, items } = useCart()
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return products
    return products.filter((p) => p.category === selectedCategory)
  }, [selectedCategory, products])

  const handleAddToCart = (productId: number) => {
    const product = products.find((p) => p.id === productId)
    if (!product) return

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      description: product.description,
      category: product.category,
    })

    // Show feedback
    const notification = document.createElement('div')
    notification.className =
      'fixed bottom-4 right-4 bg-secondary text-secondary-foreground px-4 py-2 rounded-lg shadow-lg animate-pulse z-50'
    notification.textContent = 'Added to cart!'
    document.body.appendChild(notification)
    setTimeout(() => notification.remove(), 2000)
  }

  const getCartQuantity = (productId: number) => {
    const item = items.find((i) => i.id === productId)
    return item?.quantity || 0
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <section id="menu" className="py-16 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-2 text-center">
          Our Menu
        </h2>
        <p className="text-center text-muted-foreground mb-10">
          Traditional Khmer dishes made with fresh ingredients
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-12 justify-center">
          <Button
            variant={selectedCategory === null ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(null)}
            className="rounded-full"
          >
            All
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantity={getCartQuantity(product.id)}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        {/* Cart Summary */}
        {totalItems > 0 && (
          <div className="mt-12 flex justify-center">
            <Button
              asChild
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6"
            >
              <a href="/cart">
                <ShoppingCart className="mr-2 w-5 h-5" />
                Proceed to Checkout
              </a>
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
