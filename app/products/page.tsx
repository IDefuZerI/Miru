import { getProducts } from '@/lib/shopify'
import { ProductCard } from '@/components/products/product-card'

export const metadata = {
  title: 'All Products - SportMax',
  description: 'Browse our complete range of sports products',
}

export default async function ProductsPage() {
  const products = await getProducts({ first: 24 })

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
          All Products
        </h1>
        <p className="mt-2 text-muted-foreground">
          {products.length} products in catalog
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
            Products coming soon
          </h2>
          <p className="mt-2 text-muted-foreground">
            We&apos;re working on filling the catalog
          </p>
        </div>
      )}
    </div>
  )
}
