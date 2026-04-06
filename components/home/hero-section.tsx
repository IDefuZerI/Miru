'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                New Season 2026
              </span>
            </div>

            <h1 className="mb-6 text-4xl font-black uppercase leading-none tracking-tight text-foreground sm:text-5xl lg:text-7xl">
              <span className="block">Sports</span>
              <span className="block text-primary">Equipment</span>
              <span className="block">For Champions</span>
            </h1>

            <p className="mx-auto mb-8 max-w-xl text-lg text-muted-foreground lg:mx-0">
              Professional sports equipment and apparel from leading world
              brands. Reach new heights with us.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button asChild size="lg" className="gap-2 text-base font-bold uppercase">
                <Link href="/products">
                  Browse Catalog
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-base font-bold uppercase"
              >
                <Link href="/collections/new-arrivals">New Arrivals</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
              <div>
                <p className="text-3xl font-black text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Products</p>
              </div>
              <div>
                <p className="text-3xl font-black text-primary">50+</p>
                <p className="text-sm text-muted-foreground">Brands</p>
              </div>
              <div>
                <p className="text-3xl font-black text-primary">10K+</p>
                <p className="text-sm text-muted-foreground">Customers</p>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="relative aspect-square">
              {/* Main Circle */}
              <div className="absolute inset-8 rounded-full border-2 border-dashed border-border" />
              <div className="absolute inset-16 rounded-full border border-primary/30 bg-primary/5" />

              {/* Floating Cards */}
              <div className="absolute left-0 top-1/4 w-48 -translate-x-1/4 rounded-lg border border-border bg-card p-4 shadow-xl">
                <div className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
                  Popular Item
                </div>
                <div className="text-lg font-bold text-foreground">
                  Running Shoes
                </div>
                <div className="text-primary">$149.99</div>
              </div>

              <div className="absolute bottom-1/4 right-0 w-44 translate-x-1/4 rounded-lg border border-border bg-card p-4 shadow-xl">
                <div className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
                  New Arrival
                </div>
                <div className="text-lg font-bold text-foreground">
                  Sports Bag
                </div>
                <div className="text-primary">$79.99</div>
              </div>

              <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/4 rounded-lg border border-primary bg-primary/10 px-6 py-3 backdrop-blur">
                <div className="text-center text-sm font-bold uppercase text-primary">
                  -30% Off All Items
                </div>
              </div>

              {/* Center Icon */}
              <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-4xl font-black text-primary-foreground shadow-2xl shadow-primary/30">
                S
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
