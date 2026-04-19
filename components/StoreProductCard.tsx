'use client'

import React from 'react'
import Link from 'next/link'
import { ShoppingBag, Eye, ShieldCheck } from 'lucide-react'
import { formatINR, getStockStatus } from '@/lib/constants'
import { StatusBadge } from './StatusBadge'
import styles from './StoreProductCard.module.css'

interface StoreProductCardProps {
  product: {
    id: string
    name: string
    sku: string
    category: string
    price: number
    unit: string
    minOrderQty: number
    stockQty: number
    images: string
  }
}

export function StoreProductCard({ product }: StoreProductCardProps) {
  const images = JSON.parse(product.images || '[]')
  const mainImage = images[0] || 'https://images.unsplash.com/photo-1599819177626-b50f9dd21c9b?q=80&w=800&auto=format&fit=crop'
  const stock = getStockStatus(product.stockQty, product.minOrderQty)

  return (
    <div className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={mainImage} alt={product.name} className={styles.image} />
        {product.stockQty > 0 && (
          <div className={styles.badge}>
            <StatusBadge status={stock.cls as any} />
          </div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.category}>{product.category}</span>
          <span className={styles.sku}>SKU: {product.sku}</span>
        </div>

        <h3 className={styles.name}>{product.name}</h3>

        <div className={styles.pricing}>
          <span className={styles.price}>{formatINR(product.price)}</span>
          <span className={styles.unit}>/ {product.unit}</span>
        </div>

        <div className={styles.moq}>
          Min. Order: {product.minOrderQty} {product.unit}s
        </div>

        <div className={styles.footer}>
          <Link href={`/products/${product.id}`} className="btn btn-secondary btn-sm">
            View Details
          </Link>
          <Link href={`/rfq?productId=${product.id}`} className="btn btn-primary btn-sm">
            Request Quote
          </Link>
        </div>
      </div>
    </div>
  )
}
