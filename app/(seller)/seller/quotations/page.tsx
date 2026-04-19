import { Suspense } from 'react'
import Link from 'next/link'
import { Plus, FileText } from 'lucide-react'
import { getFilteredQuotations } from '@/db/queries'
import { QuotationCard } from '@/components/QuotationCard'
import { StatusBadge } from '@/components/StatusBadge'
import { formatINR, formatDate } from '@/lib/constants'
import styles from './quotations.module.css'

export const metadata = { title: 'Quotations' }

interface PageProps {
  searchParams: Promise<{ search?: string; status?: string; view?: string }>
}

const STATUS_TABS = [
  { value: '',          label: 'All'       },
  { value: 'pending',   label: 'Pending'   },
  { value: 'responded', label: 'Responded' },
  { value: 'accepted',  label: 'Accepted'  },
  { value: 'rejected',  label: 'Rejected'  },
]

export default async function QuotationsPage({ searchParams }: PageProps) {
  const params = await searchParams
  const search = params.search ?? ''
  const status = params.status ?? ''
  const view   = params.view   ?? 'cards'

  const rfqs = await getFilteredQuotations({ search, status })

  return (
    <div className={`${styles.page} anim-fade-up`}>
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Quotations</h1>
          <p className="page-subtitle">Manage RFQs, respond to buyers, and convert to orders</p>
        </div>
        <Link href="/quotations/new" id="new-rfq-btn" className="btn btn-primary">
          <Plus size={16} /> New Quotation
        </Link>
      </div>

      {/* Filters */}
      <div className={styles.filterBar}>
        {/* Search */}
        <form method="GET" className={styles.searchForm}>
          {status && <input type="hidden" name="status" value={status} />}
          <input
            name="search"
            type="search"
            className={`input ${styles.searchInput}`}
            placeholder="Search RFQ# or buyer…"
            defaultValue={search}
          />
        </form>

        {/* Status tabs */}
        <div className={styles.statusTabs}>
          {STATUS_TABS.map(({ value, label }) => {
            const params = new URLSearchParams()
            if (value)  params.set('status', value)
            if (search) params.set('search', search)
            return (
              <Link
                key={value}
                href={`/quotations?${params.toString()}`}
                id={`status-tab-${value || 'all'}`}
                className={`${styles.tab} ${status === value ? styles.activeTab : ''}`}
              >
                {label}
              </Link>
            )
          })}
        </div>
      </div>

      {/* Summary */}
      <p className={styles.summary}>
        <strong>{rfqs.length}</strong>{' '}
        {status ? `${status} ` : ''}quotation{rfqs.length !== 1 ? 's' : ''}
        {search && <> matching "<em>{search}</em>"</>}
      </p>

      {/* Content */}
      {rfqs.length === 0 ? (
        <div className="empty-state">
          <FileText size={48} />
          <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-secondary)', marginTop: 8 }}>
            No quotations found
          </p>
          <Link href="/quotations/new" className="btn btn-primary btn-sm" style={{ marginTop: 16 }}>
            <Plus size={14} /> Create First RFQ
          </Link>
        </div>
      ) : view === 'table' ? (
        /* ── Table view ─────────────────── */
        <div className="card" style={{ padding: 0 }}>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>RFQ #</th>
                  <th>Buyer</th>
                  <th>Items</th>
                  <th>Status</th>
                  <th>Valid Until</th>
                  <th>Created</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rfqs.map((rfq) => {
                  const items = (() => { try { return JSON.parse(rfq.items) } catch { return [] } })()
                  return (
                    <tr key={rfq.id}>
                      <td>
                        <span className={`${styles.rfqNum} monospace`}>{rfq.rfqNumber}</span>
                      </td>
                      <td>
                        <p style={{ fontSize: 13, fontWeight: 600 }}>{rfq.buyerName ?? '—'}</p>
                        <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{rfq.buyerCompany ?? ''}</p>
                      </td>
                      <td>
                        <span className={styles.itemCount}>{items.length} item{items.length !== 1 ? 's' : ''}</span>
                      </td>
                      <td><StatusBadge status={rfq.status as 'active'} /></td>
                      <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                        {rfq.validUntil ? formatDate(rfq.validUntil) : '—'}
                      </td>
                      <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                        {formatDate(rfq.createdAt)}
                      </td>
                      <td>
                        <Link href={`/quotations/${rfq.id}`} className="btn btn-ghost btn-sm">View</Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* ── Card list ──────────────────── */
        <div className={`${styles.cardList} stagger`}>
          {rfqs.map((rfq) => (
            <div key={rfq.id} className="anim-fade-up">
              <QuotationCard rfq={rfq} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
