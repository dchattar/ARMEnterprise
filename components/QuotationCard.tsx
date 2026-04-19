'use client'

import Link from 'next/link'
import { FileText, User, Package, ArrowUpRight, Clock } from 'lucide-react'
import { StatusBadge } from './StatusBadge'
import { formatDate } from '@/lib/constants'
import styles from './QuotationCard.module.css'

interface QuotationCardProps {
  rfq: {
    id: string
    rfqNumber: string
    status: string
    items: string
    notes: string | null
    validUntil: Date | null
    createdAt: Date
    buyerName: string | null
    buyerCompany: string | null
  }
}

const STATUS_CONFIG: Record<string, { color: string; bg: string }> = {
  pending:   { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
  responded: { color: '#3B82F6', bg: 'rgba(59,130,246,0.1)' },
  accepted:  { color: '#22C55E', bg: 'rgba(34,197,94,0.1)'  },
  rejected:  { color: '#EF4444', bg: 'rgba(239,68,68,0.1)'  },
  expired:   { color: '#64748B', bg: 'rgba(100,116,139,0.1)' },
}

export function QuotationCard({ rfq }: QuotationCardProps) {
  const cfg = STATUS_CONFIG[rfq.status] ?? STATUS_CONFIG.pending
  const parsedItems: { productName: string; qty: number; unit: string }[] = (() => {
    try { return JSON.parse(rfq.items) } catch { return [] }
  })()

  const isExpiring =
    rfq.validUntil &&
    rfq.status === 'pending' &&
    rfq.validUntil.getTime() - Date.now() < 3 * 86_400_000

  return (
    <div className={styles.card} style={{ borderLeftColor: cfg.color }}>
      {/* Top row */}
      <div className={styles.topRow}>
        <div className={styles.rfqInfo}>
          <span className={`${styles.rfqNumber} monospace`}>{rfq.rfqNumber}</span>
          <StatusBadge status={rfq.status as 'active'} />
        </div>
        <Link href={`/quotations/${rfq.id}`} className={`btn btn-ghost btn-sm ${styles.viewBtn}`}>
          View <ArrowUpRight size={13} />
        </Link>
      </div>

      {/* Buyer */}
      <div className={styles.buyerRow}>
        <div className={styles.avatarSmall}>
          <User size={12} />
        </div>
        <div>
          <p className={styles.buyerName}>{rfq.buyerName ?? 'Unknown Buyer'}</p>
          <p className={styles.buyerCompany}>{rfq.buyerCompany ?? '—'}</p>
        </div>
      </div>

      {/* Items preview */}
      <div className={styles.itemsRow}>
        <Package size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
        <div className={styles.itemTags}>
          {parsedItems.slice(0, 2).map((item, i) => (
            <span key={i} className={styles.itemTag}>
              {item.productName} × {item.qty}
            </span>
          ))}
          {parsedItems.length > 2 && (
            <span className={styles.itemMore}>+{parsedItems.length - 2} more</span>
          )}
          {parsedItems.length === 0 && (
            <span className={styles.itemMore}>No items</span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <span className={styles.date}>
          <Clock size={11} /> {formatDate(rfq.createdAt)}
        </span>
        {rfq.validUntil && (
          <span
            className={styles.validUntil}
            style={{ color: isExpiring ? 'var(--status-danger)' : 'var(--text-muted)' }}
          >
            Valid until {formatDate(rfq.validUntil)}
          </span>
        )}
      </div>
    </div>
  )
}
