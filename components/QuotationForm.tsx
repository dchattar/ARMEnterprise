'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Trash2, Loader2, AlertCircle } from 'lucide-react'
import type { Product } from '@/db/schema'
import styles from './QuotationForm.module.css'

interface FormItem {
  productId: string
  productName: string
  qty: number
  unit: string
}

interface QuotationFormProps {
  action: (formData: FormData) => Promise<void>
  products: Product[]
  buyers: { id: string; name: string; company: string | null }[]
}

export function QuotationForm({ action, products, buyers }: QuotationFormProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState('')

  const [items, setItems] = useState<FormItem[]>([
    { productId: '', productName: '', qty: 1, unit: 'piece' },
  ])

  function addItem() {
    setItems((prev) => [...prev, { productId: '', productName: '', qty: 1, unit: 'piece' }])
  }

  function removeItem(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index))
  }

  function handleProductChange(index: number, productId: string) {
    const product = products.find((p) => p.id === productId)
    setItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              productId,
              productName: product?.name ?? '',
              qty: item.qty,
              unit: product?.unit ?? 'piece',
            }
          : item,
      ),
    )
  }

  function handleQtyChange(index: number, qty: number) {
    setItems((prev) => prev.map((item, i) => (i === index ? { ...item, qty } : item)))
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')

    const validItems = items.filter((i) => i.productId)
    if (validItems.length === 0) {
      setError('Add at least one product to the quotation.')
      return
    }

    const formData = new FormData(e.currentTarget)
    formData.set('items', JSON.stringify(validItems))

    startTransition(async () => {
      try {
        await action(formData)
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Something went wrong'
        if (!msg.includes('NEXT_REDIRECT')) setError(msg)
      }
    })
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      {error && (
        <div className={styles.error} role="alert">
          <AlertCircle size={14} /> {error}
        </div>
      )}

      {/* ── Row 1: Buyer + Valid Until ─────────────────────────────── */}
      <div className={styles.row2}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="qf-buyer">
            Buyer <span className={styles.req}>*</span>
          </label>
          <select
            id="qf-buyer"
            name="buyerId"
            className={`input ${styles.select}`}
            required
            disabled={isPending}
          >
            <option value="" disabled selected>Select buyer…</option>
            {buyers.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}{b.company ? ` · ${b.company}` : ''}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="qf-valid">
            Valid Until
          </label>
          <input
            id="qf-valid"
            name="validUntil"
            type="date"
            className="input"
            min={new Date().toISOString().slice(0, 10)}
            disabled={isPending}
          />
        </div>
      </div>

      {/* ── Product Items ──────────────────────────────────────────── */}
      <div className={styles.field}>
        <div className={styles.itemsHeader}>
          <label className={styles.label}>
            Requested Items <span className={styles.req}>*</span>
          </label>
          <button type="button" className="btn btn-ghost btn-sm" onClick={addItem} disabled={isPending}>
            <Plus size={13} /> Add Item
          </button>
        </div>

        <div className={styles.itemsTable}>
          {/* Header */}
          <div className={styles.itemRow} data-header="true">
            <span className={styles.colProduct}>Product</span>
            <span className={styles.colQty}>Qty</span>
            <span className={styles.colUnit}>Unit</span>
            <span />
          </div>

          {items.map((item, index) => (
            <div key={index} className={styles.itemRow}>
              <select
                className={`input ${styles.select} ${styles.productSelect}`}
                value={item.productId}
                onChange={(e) => handleProductChange(index, e.target.value)}
                disabled={isPending}
                required
              >
                <option value="" disabled>Select product…</option>
                {products
                  .filter((p) => p.status === 'active')
                  .map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.sku})
                    </option>
                  ))}
              </select>

              <input
                type="number"
                min="1"
                className={`input ${styles.qtyInput}`}
                value={item.qty}
                onChange={(e) => handleQtyChange(index, parseInt(e.target.value) || 1)}
                disabled={isPending}
                required
              />

              <span className={styles.unitLabel}>{item.unit}</span>

              <button
                type="button"
                className={`btn btn-ghost btn-sm ${styles.removeBtn}`}
                onClick={() => removeItem(index)}
                disabled={items.length === 1 || isPending}
                aria-label="Remove item"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ── Notes ─────────────────────────────────────────────────── */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="qf-notes">Notes to Seller</label>
        <textarea
          id="qf-notes"
          name="notes"
          className={`input ${styles.textarea}`}
          placeholder="Delivery requirements, preferred brands, timeline…"
          rows={3}
          disabled={isPending}
        />
      </div>

      {/* ── Actions ───────────────────────────────────────────────── */}
      <div className={styles.actions}>
        <button type="button" className="btn btn-secondary" onClick={() => router.back()} disabled={isPending}>
          Cancel
        </button>
        <button id="submit-quotation-btn" type="submit" className="btn btn-primary btn-lg" disabled={isPending}>
          {isPending ? (
            <><Loader2 size={15} className={styles.spin} /> Submitting…</>
          ) : (
            <><Plus size={15} /> Submit RFQ</>
          )}
        </button>
      </div>
    </form>
  )
}
