'use client'

import { useState, useTransition } from 'react'
import { formatINR } from '@/lib/constants'
import type { ResponseItem, QuotationItem } from '../actions'
import { respondToQuotation } from '../actions'
import { Loader2, AlertCircle, Send } from 'lucide-react'
import styles from './respond-form.module.css'

interface RespondFormProps {
  quotationId: string
  requestedItems: QuotationItem[]
}

export function RespondForm({ quotationId, requestedItems }: RespondFormProps) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState('')
  const [notes, setNotes] = useState('')

  const [prices, setPrices] = useState<Record<string, number>>(
    Object.fromEntries(requestedItems.map((item) => [item.productId, 0])),
  )

  function setPrice(productId: string, value: number) {
    setPrices((prev) => ({ ...prev, [productId]: value }))
  }

  const responseItems: ResponseItem[] = requestedItems.map((item) => ({
    productId:   item.productId,
    productName: item.productName,
    qty:         item.qty,
    unitPrice:   prices[item.productId] ?? 0,
    total:       (prices[item.productId] ?? 0) * item.qty,
  }))

  const grandTotal = responseItems.reduce((s, i) => s + i.total, 0)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const hasPrice = responseItems.every((i) => i.unitPrice > 0)
    if (!hasPrice) { setError('Enter a unit price for every item.'); return }

    const formData = new FormData()
    formData.set('responseItems', JSON.stringify(responseItems))
    formData.set('notes', notes)

    startTransition(async () => {
      try {
        await respondToQuotation(quotationId, formData)
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error'
        if (!msg.includes('NEXT_REDIRECT')) setError(msg)
      }
    })
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3 className={styles.sectionTitle}>Your Price Quote</h3>

      {error && (
        <div className={styles.error} role="alert">
          <AlertCircle size={13} /> {error}
        </div>
      )}

      {/* Items pricing table */}
      <div className={styles.table}>
        <div className={styles.row} data-header="true">
          <span>Product</span>
          <span>Qty</span>
          <span>Unit Price (₹)</span>
          <span>Total</span>
        </div>
        {requestedItems.map((item) => {
          const unitPrice = prices[item.productId] ?? 0
          const total = unitPrice * item.qty
          return (
            <div key={item.productId} className={styles.row}>
              <span className={styles.productName}>{item.productName}</span>
              <span className={styles.qty}>{item.qty} {item.unit}</span>
              <div className={styles.priceInputWrap}>
                <span className={styles.rupee}>₹</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className={`input ${styles.priceInput}`}
                  placeholder="0.00"
                  value={unitPrice || ''}
                  onChange={(e) => setPrice(item.productId, parseFloat(e.target.value) || 0)}
                  disabled={isPending}
                  required
                />
              </div>
              <span className={styles.rowTotal}>
                {total > 0 ? formatINR(total) : '—'}
              </span>
            </div>
          )
        })}
      </div>

      {/* Grand total */}
      <div className={styles.totalRow}>
        <span className={styles.totalLabel}>Grand Total</span>
        <span className={styles.totalAmount}>{formatINR(grandTotal)}</span>
      </div>

      {/* Notes */}
      <textarea
        className={`input ${styles.textarea}`}
        placeholder="Delivery timeline, bulk discount conditions, payment terms…"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={3}
        disabled={isPending}
      />

      <button
        id="submit-response-btn"
        type="submit"
        className="btn btn-primary"
        disabled={isPending}
        style={{ justifyContent: 'center' }}
      >
        {isPending ? (
          <><Loader2 size={14} className={styles.spin} /> Sending…</>
        ) : (
          <><Send size={14} /> Send Quote Response</>
        )}
      </button>
    </form>
  )
}
