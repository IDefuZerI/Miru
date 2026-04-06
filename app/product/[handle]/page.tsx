import { notFound } from 'next/navigation'
import { getProduct, getProducts } from '@/lib/shopify'
import { ProductDetails } from '@/components/products/product-details'

interface ProductPageProps {
  params: Promise<{ handle: string }>
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { handle } = await params
  const product = await getProduct(handle)

  if (!product) {
    return {
      title: 'Товар не знайдено - SportMax',
    }
  }

  return {
    title: `${product.title} - SportMax`,
    description: product.description || `Купити ${product.title} в SportMax`,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params
  const product = await getProduct(handle)

  if (!product) {
    notFound()
  }

  return <ProductDetails product={product} />
}

export async function generateStaticParams() {
  const products = await getProducts({ first: 50 })
  return products.map((product) => ({
    handle: product.handle,
  }))
}
