'use client'

import { useTransition } from 'react'
import { updateQuotationStatus, convertToOrder } from '../actions'
import { CheckCircle, XCircle, ShoppingCart, Loader2 } from 'lucide-react'

interface QuotationActionsProps {
  quotationId: string
  status: string
  hasResponse: boolean
}

export function QuotationActions({ quotationId, status, hasResponse }: QuotationActionsProps) {
  const [isPending, startTransition] = useTransition()

  function handleAccept() {
    startTransition(() => updateQuotationStatus(quotationId, 'accepted'))
  }
  function handleReject() {
    if (!confirm('Reject this quotation?')) return
    startTransition(() => updateQuotationStatus(quotationId, 'rejected'))
  }
  function handleConvert() {
    if (!confirm('Convert to a confirmed order? This will create an invoice.')) return
    startTransition(() => convertToOrder(quotationId))
  }
  function handleReopen() {
    startTransition(() => updateQuotationStatus(quotationId, 'pending'))
  }

  if (status === 'responded' && hasResponse) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button
          id="convert-order-btn"
          className="btn btn-primary"
          style={{ justifyContent: 'center' }}
          onClick={handleConvert}
          disabled={isPending}
        >
          {isPending ? <Loader2 size={14} className="spinner" /> : <ShoppingCart size={14} />}
          Convert to Order
        </button>
        <button
          id="accept-quotation-btn"
          className="btn btn-secondary"
          style={{ justifyContent: 'center' }}
          onClick={handleAccept}
          disabled={isPending}
        >
          <CheckCircle size={14} /> Accept Quote
        </button>
        <button
          id="reject-quotation-btn"
          className="btn btn-danger btn-sm"
          style={{ justifyContent: 'center' }}
          onClick={handleReject}
          disabled={isPending}
        >
          <XCircle size={14} /> Reject
        </button>
      </div>
    )
  }

  if (status === 'accepted') {
    return (
      <div
        style={{
          padding: '12px 16px',
          background: 'var(--status-success-bg)',
          borderRadius: 'var(--radius-md)',
          color: 'var(--status-success)',
          fontSize: 13,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <CheckCircle size={16} /> Quotation Accepted
      </div>
    )
  }

  if (status === 'rejected') {
    return (
      <button
        className="btn btn-ghost btn-sm"
        style={{ justifyContent: 'center' }}
        onClick={handleReopen}
        disabled={isPending}
      >
        Reopen as Pending
      </button>
    )
  }

  return null
}
