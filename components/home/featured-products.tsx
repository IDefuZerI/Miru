'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ProductCard } from '@/components/products/product-card'
import type { Product } from '@/lib/shopify/types'

interface FeaturedProductsProps {
  products: Product[]
  title?: string
  description?: string
  viewAllHref?: string
}

export function FeaturedProducts({
  products,
  title = 'Popular Products',
  description = 'Best deals this week',
  viewAllHref = '/products',
}: FeaturedProductsProps) {
  if (products.length === 0) {
    return null
  }

  return (
    <section className="bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
            <p className="mt-2 text-muted-foreground">{description}</p>
          </div>
          <Link
            href={viewAllHref}
            className="hidden items-center gap-1 text-sm font-semibold uppercase text-primary transition-colors hover:text-primary/80 sm:flex"
          >
            All Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <Link
          href={viewAllHref}
          className="mt-8 flex items-center justify-center gap-1 text-sm font-semibold uppercase text-primary transition-colors hover:text-primary/80 sm:hidden"
        >
          All Products
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
