'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Package, FileText, ShoppingCart,
  CreditCard, MessageSquare, Settings, Shield,
  ChevronLeft, ChevronRight,
} from 'lucide-react'
import styles from './Sidebar.module.css'

const NAV_ITEMS = [
  { href: '/seller',            icon: LayoutDashboard, label: 'Dashboard'   },
  { href: '/seller/products',    icon: Package,         label: 'Products',   badge: 0 },
  { href: '/seller/quotations',  icon: FileText,        label: 'Quotations', badge: 3 },
  { href: '/seller/orders',      icon: ShoppingCart,    label: 'Orders',     badge: 2 },
  { href: '/seller/payments',    icon: CreditCard,      label: 'Payments',   badge: 0 },
  { href: '/seller/messages',    icon: MessageSquare,   label: 'Messages',   badge: 5 },
]

const BOTTOM_ITEMS = [
  { href: '/seller/settings', icon: Settings, label: 'Settings' },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  userName: string
  userRole: string
  userCompany: string
}

export function Sidebar({ collapsed, onToggle, userName, userRole, userCompany }: SidebarProps) {
  const pathname = usePathname()

  function isActive(href: string) {
    if (href === '/seller') return pathname === '/seller'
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
        <div className={styles.logoIcon}>
          <img 
            src="/logo.jpg" 
            alt="ARM Logo" 
            style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '4px' }} 
          />
        </div>
        {!collapsed && (
          <div className={styles.logoText}>
            <span className={styles.logoName}>ARM</span>
            <span className={styles.logoSub}>Enterprise</span>
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        id="sidebar-toggle-btn"
        className={styles.toggleBtn}
        onClick={onToggle}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed
          ? <ChevronRight size={14} />
          : <ChevronLeft  size={14} />
        }
      </button>

      {/* Main nav */}
      <nav className={styles.nav}>
        {!collapsed && (
          <p className={styles.navSection}>Navigation</p>
        )}
        <ul className={styles.navList}>
          {NAV_ITEMS.map(({ href, icon: Icon, label, badge }) => {
            const active = isActive(href)
            return (
              <li key={href}>
                <Link
                  href={href}
                  id={`nav-${label.toLowerCase()}`}
                  className={`${styles.navItem} ${active ? styles.active : ''}`}
                  title={collapsed ? label : undefined}
                >
                  <span className={styles.navIcon}>
                    <Icon size={18} strokeWidth={active ? 2.5 : 2} />
                  </span>
                  {!collapsed && <span className={styles.navLabel}>{label}</span>}
                  {!collapsed && badge && badge > 0 ? (
                    <span className={styles.badge}>{badge}</span>
                  ) : null}
                  {collapsed && badge && badge > 0 ? (
                    <span className={styles.dot} />
                  ) : null}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Divider */}
      <div className={styles.sep} />

      {/* Bottom nav */}
      <ul className={styles.navList}>
        {BOTTOM_ITEMS.map(({ href, icon: Icon, label }) => (
          <li key={href}>
            <Link
              href={href}
              id={`nav-${label.toLowerCase()}`}
              className={`${styles.navItem} ${isActive(href) ? styles.active : ''}`}
              title={collapsed ? label : undefined}
            >
              <span className={styles.navIcon}>
                <Icon size={18} strokeWidth={2} />
              </span>
              {!collapsed && <span className={styles.navLabel}>{label}</span>}
            </Link>
          </li>
        ))}
      </ul>

      {/* User card */}
      <div className={`${styles.userCard} ${collapsed ? styles.userCardCollapsed : ''}`}>
        <div className={styles.avatar}>{initials}</div>
        {!collapsed && (
          <div className={styles.userInfo}>
            <p className={styles.userName}>{userName}</p>
            <p className={styles.userMeta}>{userRole} · {userCompany}</p>
          </div>
        )}
      </div>
    </aside>
  )
}
