'use client'

import { useState } from 'react'
import { Sidebar } from './Sidebar'
import { Topbar }  from './Topbar'
import styles from './AppShell.module.css'

interface AppShellProps {
  children: React.ReactNode
  userName: string
  userEmail: string
  userRole: string
  userCompany: string
}

export function AppShell({
  children,
  userName,
  userEmail,
  userRole,
  userCompany,
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className={styles.shell} data-collapsed={collapsed}>
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        userName={userName}
        userRole={userRole}
        userCompany={userCompany}
      />
      <div className={styles.main}>
        <Topbar
          userName={userName}
          userEmail={userEmail}
          userRole={userRole}
        />
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  )
}
