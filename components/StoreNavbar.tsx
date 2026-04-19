'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Shield, Search, ShoppingBag, Menu, User, LogIn } from 'lucide-react'
import styles from './StoreNavbar.module.css'

export function StoreNavbar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchValue, setSearchValue] = useState(searchParams.get('search') || '')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchValue.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchValue.trim())}`)
    } else {
      router.push('/products')
    }
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.navInner}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <img 
            src="/logo.jpg" 
            alt="ARM Logo" 
            style={{ height: '32px', width: '32px', objectFit: 'contain', marginRight: '8px', borderRadius: '4px' }} 
          />
          <span>ARM ENTERPRISE</span>
        </Link>

        {/* Search Bar */}
        <form className={styles.searchBar} onSubmit={handleSearch}>
          <Search className={styles.searchIcon} size={18} />
          <input
            type="text"
            placeholder="Search safety equipment, SKUs, or categories..."
            className={styles.searchInput}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </form>

        {/* Links */}
        <div className={styles.navLinks}>
          <Link href="/products" className={styles.navLink}>Products</Link>
          <Link href="/rfq" className={styles.navLink}>Request Quote</Link>
          <Link href="/about" className={styles.navLink}>About Us</Link>
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <Link href="/rfq" className={styles.cartBtn} title="My RFQ Cart">
            <ShoppingBag size={20} />
            <span className={styles.badge}>0</span>
          </Link>
          <div className="divider-h" style={{ width: '1px', height: '20px', background: 'var(--border-default)', margin: '0 8px' }} />
          <Link href="/login" className="btn btn-secondary btn-sm">
            <LogIn size={14} />
            <span>Login</span>
          </Link>
          <Link href="/register" className="btn btn-primary btn-sm">
             <span>Register</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}
