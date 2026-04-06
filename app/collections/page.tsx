import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { getCollections } from '@/lib/shopify'

export const metadata = {
  title: 'Collections - SportMax',
  description: 'Browse all sports product collections',
}

export default async function CollectionsPage() {
  const collections = await getCollections()

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
          All Collections
        </h1>
        <p className="mt-2 text-muted-foreground">
          Find everything you need for your sport
        </p>
      </div>

      {collections.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.handle}`}
              className="group relative overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="relative aspect-[4/3]">
                {collection.image ? (
                  <Image
                    src={collection.image.url}
                    alt={collection.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted">
                    <span className="text-5xl font-black text-muted-foreground/30">
                      {collection.title[0]}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h2 className="text-xl font-bold uppercase tracking-wide text-foreground transition-colors group-hover:text-primary">
                  {collection.title}
                </h2>
                {collection.description && (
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
      ) : (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
            <span className="text-3xl font-black text-muted-foreground">S</span>
          </div>
          <h2 className="text-xl font-bold text-foreground">
            Collections coming soon
          </h2>
          <p className="mt-2 text-muted-foreground">
            We&apos;re working on creating collections
          </p>
        </div>
      )}
    </div>
  )
}
