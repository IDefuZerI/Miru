'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ShoppingCart, Check, Truck, Shield, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/components/cart/cart-context'
import type { Product, ProductVariant } from '@/lib/shopify/types'
import { formatPrice } from '@/lib/shopify/utils'
import { cn } from '@/lib/utils'

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const { addItem } = useCart()
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants.length > 0 ? product.variants[0] : null
  )
  const [isAdded, setIsAdded] = useState(false)

  const images = product.images.edges.map((edge) => edge.node)
  const currentImage = images[selectedImageIndex]
  const price = selectedVariant?.price || product.priceRange.minVariantPrice
  const compareAtPrice = product.compareAtPriceRange?.minVariantPrice
  const hasDiscount =
    compareAtPrice &&
    parseFloat(compareAtPrice.amount) > parseFloat(price.amount)

  const handleAddToCart = async () => {
    const variant = selectedVariant || {
      id: product.id,
      title: product.title,
      availableForSale: product.availableForSale,
      selectedOptions: [],
      price: product.priceRange.minVariantPrice,
    }
    
    await addItem(variant, product)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const groupedOptions = product.options.reduce((acc, option) => {
    acc[option.name] = option.values
    return acc
  }, {} as Record<string, string[]>)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back Button */}
      <Link
        href="/products"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to Catalog
      </Link>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg border border-border bg-card">
            {currentImage ? (
              <Image
                src={currentImage.url}
                alt={currentImage.altText || product.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-muted">
                <span className="text-muted-foreground">No image available</span>
              </div>
            )}
            {hasDiscount && (
              <div className="absolute left-4 top-4 rounded-sm bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">
                SALE
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={cn(
                    'relative h-20 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all',
                    selectedImageIndex === index
                      ? 'border-primary'
                      : 'border-border hover:border-primary/50'
                  )}
                >
                  <Image
                    src={image.url}
                    alt={image.altText || `${product.title} ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-2 text-sm font-medium uppercase tracking-wide text-primary">
            {product.productType || 'Sports'}
          </div>

          <h1 className="mb-4 text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
            {product.title}
          </h1>

          <div className="mb-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-primary">
              {formatPrice(price.amount, price.currencyCode)}
            </span>
            {hasDiscount && compareAtPrice && (
              <span className="text-xl text-muted-foreground line-through">
                {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
              </span>
            )}
          </div>

          {/* Variants */}
          {Object.entries(groupedOptions).map(([optionName, values]) => (
            <div key={optionName} className="mb-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">
                {optionName}
              </h3>
              <div className="flex flex-wrap gap-2">
                {values.map((value) => {
                  const matchingVariant = product.variants.find((v) =>
                    v.selectedOptions.some(
                      (o) => o.name === optionName && o.value === value
                    )
                  )
                  const isSelected = selectedVariant?.selectedOptions.some(
                    (o) => o.name === optionName && o.value === value
                  )
                  const isAvailable = matchingVariant?.availableForSale ?? true

                  return (
                    <button
                      key={value}
                      onClick={() => matchingVariant && setSelectedVariant(matchingVariant)}
                      disabled={!isAvailable}
                      className={cn(
                        'rounded-md border px-4 py-2 text-sm font-medium transition-all',
                        isSelected
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-card text-foreground hover:border-primary/50',
                        !isAvailable && 'cursor-not-allowed opacity-50 line-through'
                      )}
                    >
                      {value}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}

          {/* Add to Cart */}
          <Button
            size="lg"
            className="mb-6 gap-2 text-base font-bold uppercase"
            onClick={handleAddToCart}
            disabled={!product.availableForSale || isAdded}
          >
            {isAdded ? (
              <>
                <Check className="h-5 w-5" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingCart className="h-5 w-5" />
                {product.availableForSale ? 'Add to Cart' : 'Out of Stock'}
              </>
            )}
          </Button>

          {/* Features */}
          <div className="mb-6 grid gap-3 rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3 text-sm">
              <Truck className="h-5 w-5 text-primary" />
              <span>Free shipping on orders over $100</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Shield className="h-5 w-5 text-primary" />
              <span>Authenticity guaranteed</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <RefreshCw className="h-5 w-5 text-primary" />
              <span>30-day return policy</span>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">
                Description
              </h3>
              <div
                className="prose prose-sm prose-invert max-w-none text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml || product.description }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
