'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Shield, Mail, Lock, Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react'
import styles from './login.module.css'

export default function LoginPage() {
  const router = useRouter()
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [showPw,   setShowPw]   = useState(false)
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    if (result?.error) {
      setError('Invalid email or password. Please try again.')
      setLoading(false)
    } else {
      // The middleware will handle the redirection, but we can also do it here 
      // by fetching the session to avoid an extra hop
      router.push('/login') // Pushing to login again will trigger the middleware's 'isAuthRoute' logic for logged-in users
      router.refresh()
    }
  }

  return (
    <div className={`${styles.card} anim-fade-up`}>
      {/* Brand */}
      <div className={styles.brand}>
        <div className={styles.logoWrap}>
          <img 
            src="/logo.jpg" 
            alt="ARM Logo" 
            style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '6px' }} 
          />
        </div>
        <h1 className={styles.brandName}>ARM Enterprise</h1>
        <p className={styles.brandTagline}>Industrial Safety Management Platform</p>
      </div>

      <div className={styles.divider} />

      {/* Form */}
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="email">Email address</label>
          <div className={styles.inputWrap}>
            <Mail size={16} className={styles.inputIcon} />
            <input
              id="email"
              type="email"
              className={`input ${styles.input}`}
              placeholder="admin@armenterp.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              autoComplete="email"
            />
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="password">Password</label>
          <div className={styles.inputWrap}>
            <Lock size={16} className={styles.inputIcon} />
            <input
              id="password"
              type={showPw ? 'text' : 'password'}
              className={`input ${styles.input} ${styles.inputPadRight}`}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
              autoComplete="current-password"
            />
            <button
              type="button"
              className={styles.eyeBtn}
              onClick={() => setShowPw((s) => !s)}
              tabIndex={-1}
              aria-label={showPw ? 'Hide password' : 'Show password'}
            >
              {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        {error && (
          <div className={styles.error} role="alert">
            <AlertCircle size={14} />
            {error}
          </div>
        )}

        <button
          type="submit"
          id="login-submit-btn"
          className={`btn btn-primary btn-lg ${styles.submitBtn}`}
          disabled={loading}
        >
          {loading ? (
            <><Loader2 size={16} className={styles.spinner} /> Signing in…</>
          ) : (
            'Sign In'
          )}
        </button>
      </form>

      <div className={styles.hint}>
        <p>Demo credentials</p>
        <code>admin@armenterp.com / Admin@123</code>
      </div>

      <p className={styles.footer}>
        © 2026 ARM Enterprise · Industrial Safety Solutions
      </p>
    </div>
  )
}
