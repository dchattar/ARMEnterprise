import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft, Edit, Package, Shield, FlaskConical, Flame,
  MoveDown, Gauge, Wind, Zap, AlertTriangle,
  BadgeCheck, Box, ShoppingCart, TrendingUp,
} from 'lucide-react'
import { getProductById } from '@/db/queries'
import { StatusBadge }   from '@/components/StatusBadge'
import { getCategoryConfig, getStockStatus, formatINR, formatDate } from '@/lib/constants'
import { DeleteButton, ToggleStatusButton } from './ActionButtons'
import styles from './product-detail.module.css'

interface PageProps {
  params: Promise<{ id: string }>
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'Personal Protective Equipment': <Shield size={28} />,
  'Chemical & Hazmat Protection':  <FlaskConical size={28} />,
  'Fire Safety & Suppression':     <Flame size={28} />,
  'Fall Protection':               <MoveDown size={28} />,
  'Gas Safety Devices':            <Gauge size={28} />,
  'Respiratory Protection':        <Wind size={28} />,
  'Electrical Safety':             <Zap size={28} />,
  'Emergency Response':            <AlertTriangle size={28} />,
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params
  const product = await getProductById(id)
  return { title: product?.name ?? 'Product' }
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id }  = await params
  const product = await getProductById(id)
  if (!product) notFound()

  const cfg   = getCategoryConfig(product.category)
  const stock = getStockStatus(product.stockQty, product.minOrderQty)
  const icon  = CATEGORY_ICONS[product.category] ?? <Package size={28} />

  const certs: string[] = (() => {
    try { return JSON.parse(product.certifications) } catch { return [] }
  })()

  const stockPct = Math.min(100, Math.round((product.stockQty / (product.minOrderQty * 10)) * 100))

  return (
    <div className={`${styles.page} anim-fade-up`}>
      {/* Back nav */}
      <div className={styles.backRow}>
        <Link href="/products" className="btn btn-ghost btn-sm">
          <ArrowLeft size={14} /> Back to Products
        </Link>
      </div>

      {/* Product header */}
      <div className={styles.header} style={{ background: cfg.gradient, borderColor: cfg.border }}>
        <div className={styles.headerLeft}>
          <div className={styles.icon} style={{ background: cfg.bg, color: cfg.color, borderColor: cfg.border }}>
            {icon}
          </div>
          <div>
            <div className={styles.headerMeta}>
              <span className={styles.categoryLabel} style={{ color: cfg.color }}>{product.category}</span>
              <span className={styles.skuLabel}>{product.sku}</span>
            </div>
            <h1 className={styles.productName}>{product.name}</h1>
            <div className={styles.badges}>
              <StatusBadge status={product.status} />
              <span
                className={styles.stockBadge}
                style={{ color: stock.color, background: `${stock.color}18` }}
              >
                {stock.label}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.headerActions}>
          <ToggleStatusButton productId={product.id} currentStatus={product.status} />
          <Link href={`/products/${product.id}/edit`} className="btn btn-primary btn-sm">
            <Edit size={14} /> Edit Product
          </Link>
        </div>
      </div>

      {/* Two-column layout */}
      <div className={styles.grid}>
        {/* ── Left column ───────────────────────────────────────────────── */}
        <div className={styles.leftCol}>
          {/* Description */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Description</h2>
            </div>
            {product.description ? (
              <p className={styles.description}>{product.description}</p>
            ) : (
              <p className={styles.noDescription}>No description provided.</p>
            )}
          </div>

          {/* Certifications */}
          {certs.length > 0 && (
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Certifications & Standards</h2>
                <BadgeCheck size={18} style={{ color: 'var(--status-success)' }} />
              </div>
              <div className={styles.certGrid}>
                {certs.map((cert) => (
                  <div key={cert} className={styles.certItem}>
                    <BadgeCheck size={14} style={{ color: 'var(--status-success)', flexShrink: 0 }} />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Product Details */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Product Details</h2>
            </div>
            <dl className={styles.detailList}>
              {[
                { label: 'Category',     value: product.category },
                { label: 'Unit of Sale', value: product.unit },
                { label: 'Status',       value: <StatusBadge status={product.status} /> },
                { label: 'Added',        value: formatDate(product.createdAt) },
              ].map(({ label, value }) => (
                <div key={label} className={styles.detailRow}>
                  <dt className={styles.detailLabel}>{label}</dt>
                  <dd className={styles.detailValue}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* ── Right column ──────────────────────────────────────────────── */}
        <div className={styles.rightCol}>
          {/* Pricing & Availability */}
          <div className="card" style={{ borderColor: cfg.border }}>
            <div className="card-header">
              <h2 className="card-title">Pricing & Availability</h2>
            </div>
            <div className={styles.pricingGrid}>
              <div className={styles.priceBlock}>
                <p className={styles.priceAmount} style={{ color: cfg.color }}>
                  {formatINR(product.price)}
                </p>
                <p className={styles.priceUnit}>per {product.unit}</p>
              </div>

              <div className={styles.metaBlocks}>
                <div className={styles.metaItem}>
                  <ShoppingCart size={16} style={{ color: 'var(--text-muted)' }} />
                  <div>
                    <p className={styles.metaLabel}>Min Order Qty</p>
                    <p className={styles.metaValue}>
                      {product.minOrderQty.toLocaleString('en-IN')} {product.unit}s
                    </p>
                  </div>
                </div>
                <div className={styles.metaItem}>
                  <Box size={16} style={{ color: 'var(--text-muted)' }} />
                  <div>
                    <p className={styles.metaLabel}>Stock Level</p>
                    <p className={styles.metaValue} style={{ color: stock.color }}>
                      {product.stockQty.toLocaleString('en-IN')} {product.unit}s
                    </p>
                  </div>
                </div>
              </div>

              {/* Stock bar */}
              <div className={styles.stockBar}>
                <div className={styles.stockBarHeader}>
                  <span className={styles.metaLabel}>Stock Level</span>
                  <span className={styles.metaLabel}>{stockPct}%</span>
                </div>
                <div className={styles.stockBarBg}>
                  <div
                    className={styles.stockBarFill}
                    style={{ width: `${stockPct}%`, background: stock.color }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Quick Actions</h2>
            </div>
            <div className={styles.quickActions}>
              <Link
                href={`/products/${product.id}/edit`}
                className="btn btn-secondary"
                style={{ justifyContent: 'center' }}
              >
                <Edit size={14} /> Edit Product
              </Link>
              <Link
                href={`/quotations/new?productId=${product.id}`}
                className="btn btn-ghost"
                style={{ justifyContent: 'center' }}
              >
                <TrendingUp size={14} /> Create Quotation
              </Link>
              <DeleteButton productId={product.id} productName={product.name} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
