import { HeroSection } from '@/components/home/hero-section'
import { CategoriesSection } from '@/components/home/categories-section'
import { FeaturedProducts } from '@/components/home/featured-products'
import { FeaturesSection } from '@/components/home/features-section'
import { getCollections, getProducts, getCollectionProducts } from '@/lib/shopify'
import type { Product } from '@/lib/shopify/types'

export default async function Home() {
  const collections = await getCollections()
  
  let featuredProducts: Product[] = []
  
  try {
    if (collections.length > 0) {
      featuredProducts = await getCollectionProducts({
        collection: collections[0].handle,
        limit: 8,
      })
    }
    
    if (featuredProducts.length === 0) {
      featuredProducts = await getProducts({ first: 8 })
    }
  } catch (error) {
    console.error('Error fetching products:', error)
    featuredProducts = []
  }

  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <CategoriesSection collections={collections} />
      <FeaturedProducts 
        products={featuredProducts}
        title="Популярні товари"
        description="Найкращі пропозиції цього тижня"
      />
    </>
  )
}
