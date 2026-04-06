'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import type { ShopifyCollection } from '@/lib/shopify/types'

interface CategoriesSectionProps {
  collections: ShopifyCollection[]
}

export function CategoriesSection({ collections }: CategoriesSectionProps) {
  if (collections.length === 0) {
    return null
  }

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
              Categories
            </h2>
            <p className="mt-2 text-muted-foreground">
              Find everything you need for your sport
            </p>
          </div>
          <Link
            href="/collections"
            className="hidden items-center gap-1 text-sm font-semibold uppercase text-primary transition-colors hover:text-primary/80 sm:flex"
          >
            All Categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collections.slice(0, 4).map((collection, index) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.handle}`}
              className={`group relative overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 ${
                index === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
              }`}
            >
              <div
                className={`relative ${
                  index === 0 ? 'aspect-square sm:aspect-[4/3]' : 'aspect-[4/3]'
                }`}
              >
                {collection.image ? (
                  <Image
                    src={collection.image.url}
                    alt={collection.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes={
                      index === 0
                        ? '(max-width: 640px) 100vw, 50vw'
                        : '(max-width: 640px) 100vw, 25vw'
                    }
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted">
                    <span className="text-4xl font-black text-muted-foreground/30">
                      {collection.title[0]}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <h3
                  className={`font-bold uppercase tracking-wide text-foreground transition-colors group-hover:text-primary ${
                    index === 0 ? 'text-xl sm:text-2xl' : 'text-lg'
                  }`}
                >
                  {collection.title}
                </h3>
                {collection.description && index === 0 && (
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {collection.description}
                  </p>
                )}
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  View Collection
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href="/collections"
          className="mt-6 flex items-center justify-center gap-1 text-sm font-semibold uppercase text-primary transition-colors hover:text-primary/80 sm:hidden"
        >
          All Categories
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
