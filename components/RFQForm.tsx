'use client'

import React, { useState } from 'react'
import { Send, CheckCircle, Package, User, Building, Mail, Phone, MessageSquare, AlertCircle } from 'lucide-react'
import { submitRFQAction } from '@/app/(store)/rfq/actions'
import styles from './RFQForm.module.css'

interface RFQFormProps {
  productId?: string
  productName?: string
  initialQuantity?: number
  isGuest?: boolean
}

export function RFQForm({ productId, productName, initialQuantity = 1, isGuest = true }: RFQFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    const formData = new FormData(e.currentTarget)
    
    // Add productId if not in form fields
    if (productId && !formData.has('productId')) {
      formData.set('productId', productId)
    }

    const result = await submitRFQAction(formData)
    
    setLoading(false)
    if (result.success) {
      setSubmitted(true)
    } else {
      setError(result.error || 'Something went wrong.')
    }
  }

  if (submitted) {
    return (
      <div className={styles.success}>
        <CheckCircle className={styles.successIcon} size={48} />
        <h3 className={styles.title}>Quote Request Received!</h3>
        <p className={styles.subtitle}>
          We've received your inquiry for <strong>{productName || 'selected items'}</strong>. 
          Our team will review your requirements and respond with a formal quotation within 24-48 business hours.
        </p>
        <button onClick={() => setSubmitted(false)} className="btn btn-secondary mt-4">
          Send another inquiry
        </button>
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div>
        <h3 className={styles.title}>Request for Quotation</h3>
        <p className={styles.subtitle}>Fill in the details below to receive a custom quote for your organization.</p>
      </div>

      {error && (
        <div className="status-badge status-rejected flex items-center gap-2 p-3 mb-4" style={{ borderRadius: 'var(--radius-md)', width: '100%' }}>
          <AlertCircle size={16} />
          <span className="text-sm font-bold">{error}</span>
        </div>
      )}

      {isGuest && (
        <>
          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Contact Name</label>
              <input required name="name" type="text" className={styles.input} placeholder="John Doe" />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Company/Organization</label>
              <input required name="company" type="text" className={styles.input} placeholder="Safety Resolute Ltd." />
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Work Email</label>
              <input required name="email" type="email" className={styles.input} placeholder="john@company.com" />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Phone Number</label>
              <input name="phone" type="tel" className={styles.input} placeholder="+91 98765-43210" />
            </div>
          </div>
        </>
      )}

      {productName ? (
        <div className={styles.field}>
          <label className={styles.label}>Inquiring About</label>
          <div className={styles.input} style={{ background: 'var(--accent-bg)', borderColor: 'var(--accent-dim)', color: 'var(--accent)', fontWeight: 600 }}>
            {productName}
          </div>
        </div>
      ) : productId && (
        <div className={styles.field}>
          <label className={styles.label}>Inquiring About</label>
          <div className={styles.input} style={{ background: 'var(--bg-subtle)', color: 'var(--text-disabled)' }}>
             Product ID: {productId}
          </div>
        </div>
      )}
      <input type="hidden" name="productId" value={productId} />

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Estimated Quantity</label>
          <input required name="quantity" type="number" min="1" defaultValue={initialQuantity} className={styles.input} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Target Delivery Date</label>
          <input name="deliveryDate" type="date" className={styles.input} />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Requirements / Additional Notes</label>
        <textarea 
          name="notes"
          className={`${styles.input} ${styles.textarea}`} 
          placeholder="Please specify any technical certifications, custom branding, or specific logistics needs..."
        />
      </div>

      <button type="submit" className={`btn btn-primary btn-lg ${styles.submitBtn}`} disabled={loading}>
        {loading ? 'Submitting...' : 'Send Quote Request'}
        {!loading && <Send size={18} />}
      </button>

      <p className="text-xs text-muted text-center">
        By submitting, you agree to ARM Enterprise's sourcing policies.
      </p>
    </form>
  )
}
