'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/components/cart/cart-context'
import type { Product } from '@/lib/shopify/types'
import { formatPrice } from '@/lib/shopify/utils'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const imageUrl = product.images.edges[0]?.node.url
  const price = product.priceRange.minVariantPrice
  const compareAtPrice = product.compareAtPriceRange?.minVariantPrice
  const hasDiscount =
    compareAtPrice &&
    parseFloat(compareAtPrice.amount) > parseFloat(price.amount)

  const variant =
    product.variants.length > 0
      ? product.variants[0]
      : {
          id: product.id,
          title: product.title,
          availableForSale: product.availableForSale,
          selectedOptions: [],
          price: product.priceRange.minVariantPrice,
        }

  const handleAddToCart = () => {
    addItem(variant, product)
  }

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
      <Link href={`/product/${product.handle}`} className="relative aspect-square overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={product.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted">
            <span className="text-muted-foreground">No image</span>
          </div>
        )}
        {hasDiscount && (
          <div className="absolute left-3 top-3 rounded-sm bg-primary px-2 py-1 text-xs font-bold text-primary-foreground">
            SALE
          </div>
        )}
        {!product.availableForSale && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80">
            <span className="rounded-sm bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
              Out of Stock
            </span>
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link href={`/product/${product.handle}`} className="flex-1">
          <h3 className="mb-2 line-clamp-2 text-sm font-semibold uppercase tracking-wide text-foreground transition-colors group-hover:text-primary">
            {product.title}
          </h3>
        </Link>
        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">
              {formatPrice(price.amount, price.currencyCode)}
            </span>
            {hasDiscount && compareAtPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
              </span>
            )}
          </div>
          <Button
            size="icon"
            variant="secondary"
            onClick={handleAddToCart}
            disabled={!product.availableForSale}
            className="h-9 w-9 shrink-0 transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="sr-only">Add to Cart</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
