'use client'

import { useState } from 'react'
import { BuyerSidebar } from './BuyerSidebar'
import { Topbar }  from './Topbar'
import styles from './AppShell.module.css' // Reuse AppShell layout styles

interface BuyerShellProps {
  children: React.ReactNode
  userName: string
  userEmail: string
  userCompany: string
}

export function BuyerShell({
  children,
  userName,
  userEmail,
  userCompany,
}: BuyerShellProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className={styles.shell} data-collapsed={collapsed}>
      <BuyerSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        userName={userName}
        userCompany={userCompany}
      />
      <div className={styles.main}>
        <Topbar
          userName={userName}
          userEmail={userEmail}
          userRole="Buyer"
        />
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  )
}
