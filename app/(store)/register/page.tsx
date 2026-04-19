'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Shield, Mail, Lock, User, Building, Phone, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react'
import { registerBuyerAction } from './actions'

export default function RegisterPage() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    const formData = new FormData(e.currentTarget)
    const result = await registerBuyerAction(formData)

    setLoading(false)
    if (result.error) {
      setError(result.error)
    } else {
      setSuccess(true)
    }
  }

  if (success) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 bg-page w-full">
        <div className="card max-width-400 text-center anim-fade-up mx-auto">
          <CheckCircle2 size={64} className="text-success mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-4">Account Created!</h1>
          <p className="text-secondary mb-8">
            Welcome to ARM Enterprise. Your buyer account has been successfully registered. 
            You can now request technical quotes and manage orders.
          </p>
          <Link href="/login" className="btn btn-primary w-full btn-lg">
            Sign In to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-page w-full" style={{ minHeight: 'calc(100vh - 200px)' }}>
      <div className="card max-width-500 w-full anim-fade-up mx-auto" style={{ padding: '40px' }}>
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <Shield size={40} className="text-accent" fill="currentColor" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Create Buyer Account</h1>
          <p className="text-sm text-secondary">Join the most trusted B2B safety marketplace.</p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          {error && (
            <div className="card" style={{ padding: '12px', background: 'rgba(var(--status-danger-rgb), 0.1)', border: '1px solid var(--status-danger)', color: 'var(--status-danger)', display: 'flex', gap: '8px', alignItems: 'center' }}>
              <AlertCircle size={16} />
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}

          <div className="grid-2">
            <div className="field">
              <label className="text-xs font-bold text-muted uppercase mb-2 block">Full Name</label>
              <div className="relative">
                <input required name="name" type="text" className="input" placeholder="John Doe" />
              </div>
            </div>
            <div className="field">
              <label className="text-xs font-bold text-muted uppercase mb-2 block">Company Name</label>
              <input required name="company" type="text" className="input" placeholder="Safety Tech Ltd." />
            </div>
          </div>

          <div className="field">
            <label className="text-xs font-bold text-muted uppercase mb-2 block">Work Email</label>
            <input required name="email" type="email" className="input" placeholder="john@company.com" />
          </div>

          <div className="field">
            <label className="text-xs font-bold text-muted uppercase mb-2 block">Password</label>
            <input required name="password" type="password" className="input" placeholder="••••••••" />
          </div>

          <button type="submit" className="btn btn-primary btn-lg mt-4 w-full" disabled={loading}>
            {loading ? 'Creating Account...' : 'Register as Buyer'}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="divider" style={{ margin: '32px 0' }} />

        <p className="text-center text-sm text-secondary">
          Already have an account? <Link href="/login" className="text-accent font-bold">Sign In</Link>
        </p>

        <p className="text-center text-xs text-muted mt-8">
          By registering, you agree to our <Link href="#" className="underline">Terms of Service</Link> and <Link href="#" className="underline">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  )
}
