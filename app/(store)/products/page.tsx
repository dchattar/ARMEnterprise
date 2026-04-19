import React, { Suspense } from 'react'
import { StoreProductCard } from '@/components/StoreProductCard'
import { ProductFiltersPanel } from '@/components/ProductFiltersPanel'
import { getPublicProducts } from '@/db/queries'
import { Search, SlidersHorizontal } from 'lucide-react'

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string
    category?: string
    min_price?: string
    max_price?: string
    in_stock?: string
    sort?: string
  }>
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams
  
  const products = await getPublicProducts({
    search: params.search,
    category: params.category,
    minPrice: params.min_price ? parseFloat(params.min_price) : undefined,
    maxPrice: params.max_price ? parseFloat(params.max_price) : undefined,
    inStockOnly: params.in_stock === 'true',
    sort: params.sort as any || 'newest'
  })

  return (
    <div className="store-products-page" style={{ padding: '40px 24px', flex: 1 }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Breadcrumb / Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Industrial Catalog</h1>
            <p className="text-secondary text-sm">
              {products.length} products found {params.category ? `in ${params.category}` : ''}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
             {/* Sort Dropdown would go here */}
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <Suspense fallback={<div className="skeleton" style={{ width: '280px', height: '600px' }} />}>
            <ProductFiltersPanel />
          </Suspense>

          {/* Results Grid */}
          <div style={{ flex: 1 }}>
            {products.length > 0 ? (
              <div className="grid-3 stagger">
                {products.map(product => (
                  <div key={product.id} className="anim-fade-up">
                    <StoreProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state card" style={{ padding: '80px' }}>
                <Search size={48} className="mb-4 text-muted" />
                <h3 className="text-lg font-bold mb-2">No products match your criteria</h3>
                <p className="text-secondary mb-6">Try adjusting your filters or search terms to find what you're looking for.</p>
                <button className="btn btn-secondary">Clear all filters</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
