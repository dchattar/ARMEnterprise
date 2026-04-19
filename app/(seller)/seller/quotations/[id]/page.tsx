import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft, User, Package, MessageSquare, Calendar,
  BadgeCheck, FileText, TrendingUp,
} from 'lucide-react'
import { getQuotationDetail } from '@/db/queries'
import { StatusBadge }    from '@/components/StatusBadge'
import { RespondForm }    from './RespondForm'
import { QuotationActions } from './QuotationActions'
import { formatDate, formatINR } from '@/lib/constants'
import type { QuotationItem, ResponseItem } from '../actions'
import styles from './quotation-detail.module.css'
import { auth } from '@/auth'
import { ChatWindow } from '@/components/ChatWindow'

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { id }      = await params
  const quotation   = await getQuotationDetail(id)
  return { title: quotation?.rfqNumber ?? 'Quotation' }
}

export default async function QuotationDetailPage({ params }: PageProps) {
  const { id }    = await params
  const session   = await auth()
  const currentUserId = (session?.user as any)?.id
  const quotation = await getQuotationDetail(id)
  if (!quotation) notFound()

  const requestedItems: QuotationItem[] = (() => {
    try { return JSON.parse(quotation.items) } catch { return [] }
  })()

  const latestResponse = quotation.responses[0] ?? null
  const responseItems: ResponseItem[] = latestResponse
    ? (() => { try { return JSON.parse(latestResponse.items) } catch { return [] } })()
    : []

  const hasResponse = quotation.responses.length > 0
  const isPending   = quotation.status === 'pending'
  const isResponded = quotation.status === 'responded'
  const isAccepted  = quotation.status === 'accepted'

  const isExpiring =
    quotation.validUntil &&
    isPending &&
    quotation.validUntil.getTime() - Date.now() < 3 * 86_400_000

  return (
    <div className={`${styles.page} anim-fade-up`}>
      {/* Back */}
      <Link href="/quotations" className="btn btn-ghost btn-sm" style={{ width: 'fit-content' }}>
        <ArrowLeft size={14} /> Back to Quotations
      </Link>

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.headerTitle}>
            <FileText size={20} style={{ color: 'var(--accent)' }} />
            <h1 className={styles.rfqNumber}>{quotation.rfqNumber}</h1>
            <StatusBadge status={quotation.status as 'active'} />
          </div>
          <div className={styles.headerMeta}>
            <span><Calendar size={12} /> Created {formatDate(quotation.createdAt)}</span>
            {quotation.validUntil && (
              <span style={{ color: isExpiring ? 'var(--status-danger)' : 'inherit' }}>
                · Valid until {formatDate(quotation.validUntil)}
                {isExpiring && ' ⚠️'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Two-column layout */}
      <div className={styles.grid}>
        {/* ── LEFT column ───────────────────────────────────────── */}
        <div className={styles.leftCol}>
          {/* Buyer card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Buyer Information</h2>
              <User size={16} style={{ color: 'var(--text-muted)' }} />
            </div>
            <dl className={styles.infoList}>
              {[
                { label: 'Name',    value: quotation.buyerName    ?? '—' },
                { label: 'Company', value: quotation.buyerCompany ?? '—' },
                { label: 'Email',   value: quotation.buyerEmail   ?? '—' },
                { label: 'Phone',   value: quotation.buyerPhone   ?? '—' },
              ].map(({ label, value }) => (
                <div key={label} className={styles.infoRow}>
                  <dt className={styles.infoLabel}>{label}</dt>
                  <dd className={styles.infoValue}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Requested Items */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Requested Items</h2>
              <span
                className={styles.countBadge}
                style={{ background: 'var(--accent-bg-md)', color: 'var(--accent)' }}
              >
                {requestedItems.length} item{requestedItems.length !== 1 ? 's' : ''}
              </span>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Product</th>
                    <th>Qty</th>
                    <th>Unit</th>
                  </tr>
                </thead>
                <tbody>
                  {requestedItems.map((item, i) => (
                    <tr key={item.productId}>
                      <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{i + 1}</td>
                      <td>
                        <p style={{ fontSize: 13, fontWeight: 600 }}>{item.productName}</p>
                      </td>
                      <td style={{ fontWeight: 700 }}>{item.qty}</td>
                      <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{item.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Buyer notes */}
          {quotation.notes && (
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Buyer Notes</h2>
                <MessageSquare size={16} style={{ color: 'var(--text-muted)' }} />
              </div>
              <p className={styles.notes}>{quotation.notes}</p>
            </div>
          )}

          {/* Existing response (if any) */}
          {hasResponse && (
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Our Quote Response</h2>
                <BadgeCheck size={16} style={{ color: 'var(--status-success)' }} />
              </div>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Qty</th>
                      <th>Unit Price</th>
                      <th>Line Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {responseItems.map((item) => (
                      <tr key={item.productId}>
                        <td style={{ fontSize: 13, fontWeight: 600 }}>{item.productName}</td>
                        <td>{item.qty}</td>
                        <td style={{ color: 'var(--accent)', fontWeight: 600 }}>{formatINR(item.unitPrice)}</td>
                        <td style={{ fontWeight: 700 }}>{formatINR(item.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={3} style={{ textAlign: 'right', fontSize: 12, color: 'var(--text-muted)', paddingRight: 12 }}>
                        Grand Total
                      </td>
                      <td style={{ fontSize: 16, fontWeight: 800, color: 'var(--accent)' }}>
                        {formatINR(latestResponse!.totalAmount)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              {latestResponse?.notes && (
                <p className={styles.notes} style={{ marginTop: 12 }}>
                  <em>Note:</em> {latestResponse.notes}
                </p>
              )}
            </div>
          )}
        </div>

        {/* ── RIGHT column ──────────────────────────────────────── */}
        <div className={styles.rightCol}>
          {/* Respond form (only when pending) */}
          {isPending && requestedItems.length > 0 && (
            <div className="card">
              <RespondForm
                quotationId={quotation.id}
                requestedItems={requestedItems}
              />
            </div>
          )}

          {/* Action buttons (when responded or accepted) */}
          {(isResponded || isAccepted) && (
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Actions</h2>
              </div>
              <QuotationActions
                quotationId={quotation.id}
                status={quotation.status}
                hasResponse={hasResponse}
              />
            </div>
          )}

          {/* Quick stats */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Summary</h2>
            </div>
            <dl className={styles.infoList}>
              <div className={styles.infoRow}>
                <dt className={styles.infoLabel}>Status</dt>
                <dd><StatusBadge status={quotation.status as 'active'} /></dd>
              </div>
              <div className={styles.infoRow}>
                <dt className={styles.infoLabel}>Items Requested</dt>
                <dd className={styles.infoValue}>{requestedItems.length}</dd>
              </div>
              <div className={styles.infoRow}>
                <dt className={styles.infoLabel}>Responses</dt>
                <dd className={styles.infoValue}>{quotation.responses.length}</dd>
              </div>
              {latestResponse && (
                <div className={styles.infoRow}>
                  <dt className={styles.infoLabel}>Quoted Total</dt>
                  <dd className={styles.infoValue} style={{ color: 'var(--accent)', fontWeight: 700 }}>
                    {formatINR(latestResponse.totalAmount)}
                  </dd>
                </div>
              )}
              <div className={styles.infoRow}>
                <dt className={styles.infoLabel}>Created</dt>
                <dd className={styles.infoValue}>{formatDate(quotation.createdAt)}</dd>
              </div>
              {quotation.validUntil && (
                <div className={styles.infoRow}>
                  <dt className={styles.infoLabel}>Valid Until</dt>
                  <dd className={styles.infoValue}>{formatDate(quotation.validUntil)}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Negotiate with Buyer */}
          <div className="mt-6">
            <ChatWindow 
                relatedQuotationId={quotation.id}
                recipientId={quotation.buyerId || undefined}
                currentUserId={currentUserId}
                title="Negotiation with Buyer"
            />
          </div>

          {/* Link to create order manually */}
          {isAccepted && (
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Order</h2>
              </div>
              <Link href="/orders" className="btn btn-ghost" style={{ justifyContent: 'center' }}>
                <TrendingUp size={14} /> View Orders
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
