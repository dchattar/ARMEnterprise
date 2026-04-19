import Link from 'next/link'
import { Suspense } from 'react'
import { Plus, Package } from 'lucide-react'
import { getFilteredProducts, getProducts } from '@/db/queries'
import { ProductCard } from '@/components/ProductCard'
import { StatusBadge } from '@/components/StatusBadge'
import { ProductFilters } from './ProductFilters'
import { getCategoryConfig, formatINR, getStockStatus } from '@/lib/constants'
import styles from './products.module.css'

export const metadata = { title: 'Products' }

interface PageProps {
  searchParams: Promise<{
    search?: string
    category?: string
    status?: string
    view?: string
  }>
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const params   = await searchParams
  const search   = params.search   ?? ''
  const category = params.category ?? ''
  const status   = params.status   ?? ''
  const view     = (params.view ?? 'grid') as 'grid' | 'table'

  const allProducts      = await getProducts(1000)
  const filteredProducts = await getFilteredProducts({ search, category, status })

  const isEmpty = filteredProducts.length === 0

  return (
    <div className={`${styles.page} anim-fade-up`}>
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">Manage your industrial safety product catalog</p>
        </div>
        <Link href="/seller/products/new" id="add-product-btn" className="btn btn-primary">
          <Plus size={16} /> Add Product
        </Link>
      </div>

      {/* Filters */}
      <Suspense>
        <ProductFilters
          totalCount={allProducts.length}
          filteredCount={filteredProducts.length}
          currentView={view}
        />
      </Suspense>

      {/* Content */}
      {isEmpty ? (
        <div className="empty-state">
          <Package size={48} />
          <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-secondary)', marginTop: 8 }}>
            No products found
          </p>
          <p style={{ fontSize: 13, marginTop: 4 }}>
            {search || category || status
              ? 'Try adjusting filters or clearing your search'
              : 'Add your first product to get started'}
          </p>
          {!search && !category && !status && (
            <Link href="/seller/products/new" className="btn btn-primary btn-sm" style={{ marginTop: 16 }}>
              <Plus size={14} /> Add Product
            </Link>
          )}
        </div>
      ) : view === 'grid' ? (
        /* ── Grid view ───────────────────────────────── */
        <div className={`${styles.grid} stagger`}>
          {filteredProducts.map((product) => (
            <div key={product.id} className="anim-fade-up">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        /* ── Table view ──────────────────────────────── */
        <div className="card" style={{ padding: 0 }}>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Min Qty</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => {
                  const cfg   = getCategoryConfig(product.category)
                  const stock = getStockStatus(product.stockQty, product.minOrderQty)
                  return (
                    <tr key={product.id}>
                      <td>
                        <div>
                          <p className={styles.tblName}>{product.name}</p>
                          <p className={`${styles.tblSku} monospace`}>{product.sku}</p>
                        </div>
                      </td>
                      <td>
                        <span
                          className={styles.catBadge}
                          style={{ color: cfg.color, background: cfg.bg }}
                        >
                          {product.category}
                        </span>
                      </td>
                      <td>
                        <span className={styles.tblPrice}>{formatINR(product.price)}</span>
                        <span className={styles.tblUnit}>/{product.unit}</span>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>
                        {product.minOrderQty.toLocaleString('en-IN')}
                      </td>
                      <td>
                        <span style={{ color: stock.color, fontSize: 12, fontWeight: 500 }}>
                          {product.stockQty.toLocaleString('en-IN')} units
                        </span>
                      </td>
                      <td><StatusBadge status={product.status} /></td>
                      <td>
                        <div style={{ display: 'flex', gap: 4 }}>
                          <Link href={`/seller/products/${product.id}/edit`} className="btn btn-ghost btn-sm">Edit</Link>
                          <Link href={`/seller/products/${product.id}`}      className="btn btn-ghost btn-sm">View</Link>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
