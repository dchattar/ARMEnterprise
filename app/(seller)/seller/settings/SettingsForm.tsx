'use client'

import React, { useState } from 'react'
import { Mail, Shield, Save, CheckCircle2, AlertCircle, PhoneCall } from 'lucide-react'
import { updateSettingAction } from './actions'

interface SettingsFormProps {
  initialConfig: Record<string, string>
}

export function SettingsForm({ initialConfig }: SettingsFormProps) {
  const [loading, setLoading] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [values, setValues] = useState(initialConfig)

  const handleUpdate = async (key: string, value: string) => {
    setLoading(key)
    setSuccess(null)
    setError(null)

    const result = await updateSettingAction(key, value)

    setLoading(null)
    if (result.success) {
      setSuccess(key)
      setValues(prev => ({ ...prev, [key]: value }))
      setTimeout(() => setSuccess(null), 3000)
    } else {
      setError(result.error || 'Update failed')
    }
  }

  return (
    <div className="flex flex-col gap-10">
      {/* Seller Quotation Email */}
      <div className="flex flex-col gap-3">
        <label className="text-xs font-bold text-muted uppercase tracking-wider flex items-center gap-2">
           <Mail size={14} /> Seller Quotation Email
        </label>
        <div className="flex gap-3">
          <input 
            type="email" 
            className="input" 
            placeholder="sales@armenterprise.com"
            value={values.seller_quotation_email || ''}
            onChange={(e) => setValues(prev => ({ ...prev, seller_quotation_email: e.target.value }))}
          />
          <button 
            className="btn btn-primary"
            onClick={() => handleUpdate('seller_quotation_email', values.seller_quotation_email)}
            disabled={loading === 'seller_quotation_email'}
          >
            {loading === 'seller_quotation_email' ? 'Saving...' : <Save size={18} />}
          </button>
        </div>
        {success === 'seller_quotation_email' && (
            <p className="text-xs text-success flex items-center gap-1 mt-1">
                <CheckCircle2 size={12} /> Email routing updated successfully.
            </p>
        )}
      </div>

      <div className="divider" style={{ margin: 0 }} />

      {/* Technical Contact Info */}
      <div className="flex flex-col gap-3">
        <label className="text-xs font-bold text-muted uppercase tracking-wider flex items-center gap-2">
           <PhoneCall size={14} /> Technical Contact Info
        </label>
        <div className="flex gap-3">
          <input 
            type="text" 
            className="input" 
            placeholder="+91-XXXXX-XXXXX or support@armenterprise.com"
            value={values.technical_contact_info || ''}
            onChange={(e) => setValues(prev => ({ ...prev, technical_contact_info: e.target.value }))}
          />
          <button 
            className="btn btn-primary"
            onClick={() => handleUpdate('technical_contact_info', values.technical_contact_info)}
            disabled={loading === 'technical_contact_info'}
          >
            {loading === 'technical_contact_info' ? 'Saving...' : <Save size={18} />}
          </button>
        </div>
        {success === 'technical_contact_info' && (
            <p className="text-xs text-success flex items-center gap-1 mt-1">
                <CheckCircle2 size={12} /> Contact information updated successfully.
            </p>
        )}
      </div>

      {error && (
        <div className="p-4 bg-status-danger-bg text-status-danger rounded-xl flex items-center gap-3 border border-status-danger mt-4">
            <AlertCircle size={20} />
            <span className="text-sm font-medium">{error}</span>
        </div>
      )}
    </div>
  )
}
