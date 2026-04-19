'use client'

import React from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Check, X, Filter, ChevronDown } from 'lucide-react'
import { PRODUCT_CATEGORIES } from '@/lib/constants'
import styles from './ProductFiltersPanel.module.css'

export function ProductFiltersPanel() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const currentCategory = searchParams.get('category')
  const currentMinPrice = searchParams.get('min_price') || ''
  const currentMaxPrice = searchParams.get('max_price') || ''
  const inStockOnly = searchParams.get('in_stock') === 'true'

  const toggleFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === null) {
      params.delete(key)
    } else if (params.get(key) === value) {
      params.delete(key)
    } else {
      params.set(key, value)
    }
    router.push(`/products?${params.toString()}`)
  }

  const setPrice = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (!value) {
      params.delete(key)
    } else {
      params.set(key, value)
    }
    router.push(`/products?${params.toString()}`, { scroll: false })
  }

  const clearAll = () => {
    router.push('/products')
  }

  const activeFilters = []
  if (currentCategory) activeFilters.push({ key: 'category', label: currentCategory })
  if (inStockOnly) activeFilters.push({ key: 'in_stock', label: 'In Stock Only' })

  return (
    <aside className={styles.panel}>
      <div className={styles.section}>
        <div className={styles.title}>
          <span>Filters</span>
          {(activeFilters.length > 0 || currentMinPrice || currentMaxPrice) && (
            <button onClick={clearAll} className="btn-ghost btn-sm" style={{ padding: 0, fontSize: '11px' }}>
              Clear All
            </button>
          )}
        </div>
        
        {activeFilters.length > 0 && (
          <div className={styles.activeFilters}>
            {activeFilters.map(f => (
              <div key={f.key} className={styles.filterTag}>
                {f.label}
                <button onClick={() => toggleFilter(f.key, null)}><X size={12} /></button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Categories */}
      <div className={styles.section}>
        <h4 className={styles.title}>Category</h4>
        <div className={styles.list}>
          {PRODUCT_CATEGORIES.map(cat => (
            <div 
              key={cat} 
              className={`${styles.item} ${currentCategory === cat ? styles.checked : ''}`}
              onClick={() => toggleFilter('category', cat)}
            >
              <div className={styles.checkbox}>
                {currentCategory === cat && <Check size={12} />}
              </div>
              {cat}
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className={styles.section}>
        <h4 className={styles.title}>Price Range</h4>
        <div className={styles.priceInputs}>
          <input 
            type="number" 
            placeholder="Min" 
            className={styles.priceInput}
            value={currentMinPrice}
            onChange={(e) => setPrice('min_price', e.target.value)}
          />
          <span style={{ color: 'var(--text-disabled)' }}>—</span>
          <input 
            type="number" 
            placeholder="Max" 
            className={styles.priceInput}
            value={currentMaxPrice}
            onChange={(e) => setPrice('max_price', e.target.value)}
          />
        </div>
      </div>

      {/* Availability */}
      <div className={styles.section}>
        <h4 className={styles.title}>Availability</h4>
        <div 
          className={`${styles.item} ${inStockOnly ? styles.checked : ''}`}
          onClick={() => toggleFilter('in_stock', inStockOnly ? 'false' : 'true')}
        >
          <div className={styles.checkbox}>
            {inStockOnly && <Check size={12} />}
          </div>
          In Stock Only
        </div>
      </div>
    </aside>
  )
}
