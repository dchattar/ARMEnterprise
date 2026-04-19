'use client'

import { useState, useRef, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { X, Plus, Loader2, AlertCircle } from 'lucide-react'
import { PRODUCT_CATEGORIES, PRODUCT_UNITS } from '@/lib/constants'
import type { Product } from '@/db/schema'
import styles from './ProductForm.module.css'

interface ProductFormProps {
  /** The bound server action: createProduct(FormData) or updateProduct(id, FormData) */
  action: (formData: FormData) => Promise<void>
  /** Pre-filled product data for edit mode */
  product?: Product
}

export function ProductForm({ action, product }: ProductFormProps) {
  const router  = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState('')

  // Controlled cert tags
  const initCerts: string[] = product?.certifications
    ? (() => { try { return JSON.parse(product.certifications) } catch { return [] } })()
    : []
  const [certs, setCerts]       = useState<string[]>(initCerts)
  const [certInput, setCertInput] = useState('')

  function addCert(value: string) {
    const trimmed = value.trim()
    if (trimmed && !certs.includes(trimmed)) {
      setCerts((prev) => [...prev, trimmed])
    }
    setCertInput('')
  }

  function removeCert(cert: string) {
    setCerts((prev) => prev.filter((c) => c !== cert))
  }

  function handleCertKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addCert(certInput)
    }
    if (e.key === 'Backspace' && certInput === '' && certs.length > 0) {
      setCerts((prev) => prev.slice(0, -1))
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const formData = new FormData(e.currentTarget)
    // Inject the serialised certs
    formData.set('certifications', certs.join(','))

    startTransition(async () => {
      try {
        await action(formData)
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Something went wrong'
        // Ignore the Next.js redirect sentinel (it's not a real error)
        if (!msg.includes('NEXT_REDIRECT')) {
          setError(msg)
        }
      }
    })
  }

  const isEdit = !!product

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
      {error && (
        <div className={styles.errorBanner} role="alert">
          <AlertCircle size={14} /> {error}
        </div>
      )}

      {/* ── Row 1: SKU / Status / Unit ─────────────────────────────────── */}
      <div className={styles.row3}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="pf-sku">
            SKU <span className={styles.req}>*</span>
          </label>
          <input
            id="pf-sku"
            name="sku"
            className="input"
            placeholder="PPE-HH-001"
            defaultValue={product?.sku ?? ''}
            required
            disabled={isPending}
          />
          <p className={styles.hint}>Uppercase, e.g. PPE-HH-001</p>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="pf-unit">
            Unit <span className={styles.req}>*</span>
          </label>
          <select
            id="pf-unit"
            name="unit"
            className={`input ${styles.select}`}
            defaultValue={product?.unit ?? 'piece'}
            required
            disabled={isPending}
          >
            {PRODUCT_UNITS.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="pf-status">
            Status <span className={styles.req}>*</span>
          </label>
          <select
            id="pf-status"
            name="status"
            className={`input ${styles.select}`}
            defaultValue={product?.status ?? 'active'}
            required
            disabled={isPending}
          >
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* ── Row 2: Name ────────────────────────────────────────────────── */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="pf-name">
          Product Name <span className={styles.req}>*</span>
        </label>
        <input
          id="pf-name"
          name="name"
          className="input"
          placeholder="3M H-700 Hard Hat"
          defaultValue={product?.name ?? ''}
          required
          disabled={isPending}
        />
      </div>

      {/* ── Row 3: Category ────────────────────────────────────────────── */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="pf-category">
          Category <span className={styles.req}>*</span>
        </label>
        <select
          id="pf-category"
          name="category"
          className={`input ${styles.select}`}
          defaultValue={product?.category ?? ''}
          required
          disabled={isPending}
        >
          <option value="" disabled>Select a category…</option>
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* ── Row 4: Price / Min Order / Stock ───────────────────────────── */}
      <div className={styles.row3}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="pf-price">
            Price (₹) <span className={styles.req}>*</span>
          </label>
          <div className={styles.inputPrefix}>
            <span className={styles.prefix}>₹</span>
            <input
              id="pf-price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              className={`input ${styles.prefixInput}`}
              placeholder="450.00"
              defaultValue={product?.price?.toString() ?? ''}
              required
              disabled={isPending}
            />
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="pf-moq">
            Min Order Qty <span className={styles.req}>*</span>
          </label>
          <input
            id="pf-moq"
            name="minOrderQty"
            type="number"
            min="1"
            className="input"
            placeholder="10"
            defaultValue={product?.minOrderQty?.toString() ?? '1'}
            required
            disabled={isPending}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="pf-stock">
            Stock Qty <span className={styles.req}>*</span>
          </label>
          <input
            id="pf-stock"
            name="stockQty"
            type="number"
            min="0"
            className="input"
            placeholder="100"
            defaultValue={product?.stockQty?.toString() ?? '0'}
            required
            disabled={isPending}
          />
        </div>
      </div>

      {/* ── Row 5: Description ─────────────────────────────────────────── */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="pf-desc">Description</label>
        <textarea
          id="pf-desc"
          name="description"
          className={`input ${styles.textarea}`}
          placeholder="Detailed product description including specifications, standards met, and key features…"
          defaultValue={product?.description ?? ''}
          disabled={isPending}
          rows={4}
        />
      </div>

      {/* ── Row 6: Certifications (tag input) ─────────────────────────── */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="pf-cert-input">
          Certifications
        </label>
        <div className={styles.tagInput} data-focused="false">
          {certs.map((cert) => (
            <span key={cert} className={styles.tag}>
              {cert}
              <button
                type="button"
                className={styles.tagRemove}
                onClick={() => removeCert(cert)}
                aria-label={`Remove ${cert}`}
              >
                <X size={10} />
              </button>
            </span>
          ))}
          <input
            id="pf-cert-input"
            type="text"
            className={styles.tagInput__input}
            placeholder={certs.length === 0 ? 'Type cert name and press Enter…' : 'Add more…'}
            value={certInput}
            onChange={(e) => setCertInput(e.target.value)}
            onKeyDown={handleCertKeyDown}
            onBlur={() => certInput && addCert(certInput)}
            disabled={isPending}
          />
        </div>
        <p className={styles.hint}>Press <kbd>Enter</kbd> or <kbd>,</kbd> after each certification (e.g. ISI Mark, ANSI Z89.1)</p>
      </div>

      {/* ── Actions ────────────────────────────────────────────────────── */}
      <div className={styles.formActions}>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => router.back()}
          disabled={isPending}
        >
          Cancel
        </button>
        <button
          id="product-form-submit"
          type="submit"
          className="btn btn-primary btn-lg"
          disabled={isPending}
        >
          {isPending ? (
            <><Loader2 size={16} className={styles.spinner} /> Saving…</>
          ) : isEdit ? (
            'Update Product'
          ) : (
            <><Plus size={16} /> Add Product</>
          )}
        </button>
      </div>
    </form>
  )
}
