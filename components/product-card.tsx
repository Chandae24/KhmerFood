'use client'

import { Button } from '@/components/ui/button'
import { ShoppingCart } from 'lucide-react'
import Image from 'next/image'

export default function ProductCard({
  product,
  quantity,
  onAddToCart,
}: {
  product: any
  quantity: number
  onAddToCart: (id: number) => void
}) {
  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      {/* Product Image */}
      {product.image ? (
        <div className="relative w-full h-48 bg-muted">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-4xl">
          🍜
        </div>
      )}

      {/* Product Info */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-card-foreground text-lg line-clamp-2">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
            {product.description}
          </p>
        </div>

        {/* Price & Category */}
        <div className="flex items-center justify-between">
          <span className="text-secondary font-bold text-lg">
            ${parseFloat(product.price).toFixed(2)}
          </span>
          <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
            {product.category}
          </span>
        </div>

        {/* Add to Cart Button */}
        <Button
          onClick={() => onAddToCart(product.id)}
          className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2"
        >
          <ShoppingCart className="w-4 h-4" />
          {quantity > 0 ? `In Cart (${quantity})` : 'Add to Cart'}
        </Button>
      </div>
    </div>
  )
}
