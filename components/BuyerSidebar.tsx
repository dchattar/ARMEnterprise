'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, FileSearch, ShoppingBag, 
  MessageSquare, User, Settings,
  ChevronLeft, ChevronRight,
  LogOut
} from 'lucide-react'
import { signOut } from 'next-auth/react'
import styles from './Sidebar.module.css' // Reuse sidebar styles

const BUYER_NAV_ITEMS = [
  { href: '/buyer',            icon: LayoutDashboard, label: 'Overview'      },
  { href: '/buyer/quotations', icon: FileSearch,      label: 'My Quotations', badge: 0 },
  { href: '/buyer/orders',     icon: ShoppingBag,     label: 'My Orders',     badge: 0 },
  { href: '/buyer/messages',   icon: MessageSquare,   label: 'Messages',      badge: 2 },
]

interface BuyerSidebarProps {
  collapsed: boolean
  onToggle: () => void
  userName: string
  userCompany: string
}

export function BuyerSidebar({ collapsed, onToggle, userName, userCompany }: BuyerSidebarProps) {
  const pathname = usePathname()

  function isActive(href: string) {
    if (href === '/buyer') return pathname === '/buyer'
    return pathname.startsWith(href)
  }

  const initials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      {/* Logo */}
      <div className={styles.logo}>
        <div className={styles.logoIcon} style={{ background: 'var(--accent)' }}>
            <img 
            src="/logo.jpg" 
            alt="ARM Logo" 
            style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '4px' }} 
            />
        </div>
        {!collapsed && (
          <div className={styles.logoText}>
            <span className={styles.logoName}>ARM</span>
            <span className={styles.logoSub} style={{ color: 'var(--accent)' }}>Buyer Portal</span>
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        id="buyer-sidebar-toggle"
        className={styles.toggleBtn}
        onClick={onToggle}
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Main nav */}
      <nav className={styles.nav}>
        {!collapsed && <p className={styles.navSection}>Procurement</p>}
        <ul className={styles.navList}>
          {BUYER_NAV_ITEMS.map(({ href, icon: Icon, label, badge }) => {
            const active = isActive(href)
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`${styles.navItem} ${active ? styles.active : ''}`}
                >
                  <span className={styles.navIcon}>
                    <Icon size={18} strokeWidth={active ? 2.5 : 2} />
                  </span>
                  {!collapsed && <span className={styles.navLabel}>{label}</span>}
                  {(!collapsed && (badge ?? 0) > 0) && <span className={styles.badge}>{badge}</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className={styles.sep} />

      {/* Bottom Nav */}
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li>
            <Link href="/buyer/profile" className={styles.navItem}>
              <span className={styles.navIcon}><User size={18} /></span>
              {!collapsed && <span className={styles.navLabel}>My Profile</span>}
            </Link>
          </li>
          <li>
            <button 
                onClick={() => signOut({ callbackUrl: '/' })} 
                className={styles.navItem} 
                style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <span className={styles.navIcon}><LogOut size={18} /></span>
              {!collapsed && <span className={styles.navLabel}>Logout</span>}
            </button>
          </li>
        </ul>
      </nav>

      {/* User Card */}
      <div className={`${styles.userCard} ${collapsed ? styles.userCardCollapsed : ''}`}>
        <div className={styles.avatar}>{initials}</div>
        {!collapsed && (
          <div className={styles.userInfo}>
            <p className={styles.userName}>{userName}</p>
            <p className={styles.userMeta}>{userCompany}</p>
          </div>
        )}
      </div>
    </aside>
  )
}
