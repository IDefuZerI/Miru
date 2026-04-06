import { notFound } from 'next/navigation'
import { getCollections, getCollectionProducts } from '@/lib/shopify'
import { ProductCard } from '@/components/products/product-card'

interface CollectionPageProps {
  params: Promise<{ handle: string }>
}

export async function generateMetadata({ params }: CollectionPageProps) {
  const { handle } = await params
  const collections = await getCollections()
  const collection = collections.find((c) => c.handle === handle)

  if (!collection) {
    return {
      title: 'Collection Not Found - SportMax',
    }
  }

  return {
    title: `${collection.title} - SportMax`,
    description: collection.description || `${collection.title} collection at SportMax`,
  }
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { handle } = await params
  const collections = await getCollections()
  const collection = collections.find((c) => c.handle === handle)

  if (!collection) {
    notFound()
  }

  const products = await getCollectionProducts({
    collection: handle,
    limit: 24,
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
          {collection.title}
        </h1>
        {collection.description && (
          <p className="mt-2 max-w-2xl text-muted-foreground">
            {collection.description}
          </p>
        )}
        <p className="mt-2 text-sm text-muted-foreground">
          {products.length} products
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
            <span className="text-3xl font-black text-muted-foreground">S</span>
          </div>
          <h2 className="text-xl font-bold text-foreground">
            Products in this collection coming soon
          </h2>
          <p className="mt-2 text-muted-foreground">
            We&apos;re working on filling the catalog
          </p>
        </div>
      )}
    </div>
  )
}

export async function generateStaticParams() {
  const collections = await getCollections()
  return collections.map((collection) => ({
    handle: collection.handle,
  }))
}
