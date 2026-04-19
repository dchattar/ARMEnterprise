'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useCallback, useState, useTransition } from 'react'
import { Search, X, LayoutGrid, List } from 'lucide-react'
import { PRODUCT_CATEGORIES } from '@/lib/constants'
import styles from './ProductFilters.module.css'

interface ProductFiltersProps {
  totalCount: number
  filteredCount: number
  currentView: 'grid' | 'table'
}

export function ProductFilters({ totalCount, filteredCount, currentView }: ProductFiltersProps) {
  const router      = useRouter()
  const pathname    = usePathname()
  const searchParams = useSearchParams()
  const [, startTransition] = useTransition()

  const search   = searchParams.get('search')   ?? ''
  const category = searchParams.get('category') ?? ''
  const status   = searchParams.get('status')   ?? ''
  const view     = currentView

  const [localSearch, setLocalSearch] = useState(search)

  const setParam = useCallback((key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) { params.set(key, value) } else { params.delete(key) }
    startTransition(() => router.push(`${pathname}?${params.toString()}`))
  }, [router, pathname, searchParams])

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault()
    setParam('search', localSearch)
  }

  function clearSearch() {
    setLocalSearch('')
    setParam('search', '')
  }

  const hasFilters = search || category || status

  return (
    <div className={styles.root}>
      {/* Filter bar */}
      <div className={styles.bar}>
        {/* Search */}
        <form className={styles.searchForm} onSubmit={handleSearchSubmit} role="search">
          <Search size={14} className={styles.searchIcon} />
          <input
            id="product-search"
            type="search"
            className={styles.searchInput}
            placeholder="Search name or SKU…"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            aria-label="Search products"
          />
          {localSearch && (
            <button type="button" className={styles.clearBtn} onClick={clearSearch} aria-label="Clear search">
              <X size={13} />
            </button>
          )}
        </form>

        {/* Category dropdown */}
        <select
          id="product-category-filter"
          className={styles.select}
          value={category}
          onChange={(e) => setParam('category', e.target.value)}
          aria-label="Filter by category"
        >
          <option value="">All Categories</option>
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Status tabs */}
        <div className={styles.statusTabs} role="group" aria-label="Filter by status">
          {[
            { value: '',         label: 'All'      },
            { value: 'active',   label: 'Active'   },
            { value: 'draft',    label: 'Draft'    },
            { value: 'inactive', label: 'Inactive' },
          ].map(({ value, label }) => (
            <button
              key={value}
              type="button"
              id={`status-filter-${value || 'all'}`}
              className={`${styles.statusTab} ${status === value ? styles.activeTab : ''}`}
              onClick={() => setParam('status', value)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* View toggle */}
        <div className={styles.viewToggle} role="group" aria-label="View mode">
          <button
            id="view-grid-btn"
            type="button"
            className={`${styles.viewBtn} ${view === 'grid' ? styles.activeView : ''}`}
            onClick={() => setParam('view', 'grid')}
            aria-label="Grid view"
            title="Grid view"
          >
            <LayoutGrid size={15} />
          </button>
          <button
            id="view-table-btn"
            type="button"
            className={`${styles.viewBtn} ${view === 'table' ? styles.activeView : ''}`}
            onClick={() => setParam('view', 'table')}
            aria-label="Table view"
            title="Table view"
          >
            <List size={15} />
          </button>
        </div>
      </div>

      {/* Results summary */}
      <div className={styles.summary}>
        {hasFilters ? (
          <p>
            Showing <strong>{filteredCount}</strong> of{' '}
            <strong>{totalCount}</strong> products
            {search && <> matching "<em>{search}</em>"</>}
            {' '}
            <button
              type="button"
              className={styles.clearAll}
              onClick={() => { setLocalSearch(''); router.push(pathname) }}
            >
              Clear filters
            </button>
          </p>
        ) : (
          <p><strong>{totalCount}</strong> products in catalog</p>
        )}
      </div>
    </div>
  )
}
