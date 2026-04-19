'use client'

import { useState, useRef, useEffect } from 'react'
import { signOut } from 'next-auth/react'
import { Bell, Search, LogOut, User, ChevronDown, Settings } from 'lucide-react'
import Link from 'next/link'
import styles from './Topbar.module.css'

interface TopbarProps {
  userName: string
  userEmail: string
  userRole: string
}

export function Topbar({ userName, userEmail, userRole }: TopbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const initials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <header className={styles.topbar}>
      {/* Search */}
      <div className={styles.searchWrap}>
        <Search size={15} className={styles.searchIcon} />
        <input
          id="global-search"
          type="search"
          className={styles.searchInput}
          placeholder="Search orders, products, quotations…"
        />
        <kbd className={styles.kbd}>⌘K</kbd>
      </div>

      <div className={styles.actions}>
        {/* Notifications */}
        <button id="notifications-btn" className="btn-icon" aria-label="Notifications">
          <div className={styles.bellWrap}>
            <Bell size={18} />
            <span className={styles.notifDot} />
          </div>
        </button>

        {/* User dropdown */}
        <div ref={dropdownRef} className={styles.userWrap}>
          <button
            id="user-menu-btn"
            className={styles.userBtn}
            onClick={() => setDropdownOpen((o) => !o)}
            aria-expanded={dropdownOpen}
            aria-haspopup="menu"
          >
            <div className={styles.avatar}>{initials}</div>
            <div className={styles.userMeta}>
              <span className={styles.userName}>{userName}</span>
              <span className={styles.userRole}>{userRole}</span>
            </div>
            <ChevronDown size={14} className={`${styles.chevron} ${dropdownOpen ? styles.chevronOpen : ''}`} />
          </button>

          {dropdownOpen && (
            <div className={`${styles.dropdown} anim-fade-up`} role="menu">
              <div className={styles.dropdownHeader}>
                <p className={styles.dropdownName}>{userName}</p>
                <p className={styles.dropdownEmail}>{userEmail}</p>
              </div>
              <div className={styles.dropdownDivider} />
              <Link
                href="/settings"
                className={styles.dropdownItem}
                onClick={() => setDropdownOpen(false)}
                role="menuitem"
              >
                <Settings size={14} /> Settings
              </Link>
              <button
                id="logout-btn"
                className={`${styles.dropdownItem} ${styles.dropdownDanger}`}
                onClick={() => signOut({ callbackUrl: '/login' })}
                role="menuitem"
              >
                <LogOut size={14} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
