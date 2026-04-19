'use client'

import Link from 'next/link'
import { Package, Shield, FlaskConical, Flame, MoveDown, Gauge, Wind, Zap, AlertTriangle, Edit, ArrowUpRight } from 'lucide-react'
import { getCategoryConfig, getStockStatus, formatINR } from '@/lib/constants'
import { StatusBadge } from './StatusBadge'
import type { Product } from '@/db/schema'
import styles from './ProductCard.module.css'

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'Personal Protective Equipment': <Shield size={22} />,
  'Chemical & Hazmat Protection':  <FlaskConical size={22} />,
  'Fire Safety & Suppression':     <Flame size={22} />,
  'Fall Protection':               <MoveDown size={22} />,
  'Gas Safety Devices':            <Gauge size={22} />,
  'Respiratory Protection':        <Wind size={22} />,
  'Electrical Safety':             <Zap size={22} />,
  'Emergency Response':            <AlertTriangle size={22} />,
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const cfg   = getCategoryConfig(product.category)
  const stock = getStockStatus(product.stockQty, product.minOrderQty)
  const icon  = CATEGORY_ICONS[product.category] ?? <Package size={22} />

  const certs: string[] = (() => {
    try { return JSON.parse(product.certifications) }
    catch { return [] }
  })()

  return (
    <div className={styles.card}>
      {/* Top band */}
      <div className={styles.cardTop} style={{ background: cfg.gradient }}>
        <div
          className={styles.iconWrap}
          style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}
        >
          {icon}
        </div>
        <div className={styles.topRight}>
          <StatusBadge status={product.status} />
          <span
            className={styles.categoryTag}
            style={{ color: cfg.color, background: cfg.bg }}
          >
            {product.category.split(' ').slice(-1)[0]}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className={styles.cardBody}>
        <Link href={`/products/${product.id}`} className={styles.nameLink}>
          <h3 className={styles.productName}>{product.name}</h3>
        </Link>
        <p className={`${styles.sku} monospace`}>{product.sku}</p>

        {certs.length > 0 && (
          <div className={styles.certs}>
            {certs.slice(0, 2).map((c) => (
              <span key={c} className={styles.certTag}>{c}</span>
            ))}
            {certs.length > 2 && (
              <span className={styles.certMore}>+{certs.length - 2}</span>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className={styles.cardFooter}>
        <div>
          <p className={styles.price} style={{ color: cfg.color }}>
            {formatINR(product.price)}
            <span className={styles.priceUnit}> / {product.unit}</span>
          </p>
          <p className={styles.stockLine} style={{ color: stock.color }}>
            <span className={styles.stockDot} style={{ background: stock.color }} />
            {stock.label} · {product.stockQty.toLocaleString('en-IN')} units
          </p>
        </div>
        <div className={styles.actions}>
          <Link
            href={`/products/${product.id}/edit`}
            className={`btn btn-ghost btn-sm ${styles.iconBtn}`}
            title="Edit product"
          >
            <Edit size={14} />
          </Link>
          <Link
            href={`/products/${product.id}`}
            className={`btn btn-ghost btn-sm ${styles.iconBtn}`}
            title="View details"
          >
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  )
}
