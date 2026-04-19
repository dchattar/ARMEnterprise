import React from 'react'
import { StoreNavbar } from '@/components/StoreNavbar'
import { StoreFooter } from '@/components/StoreFooter'

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="store-shell" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <StoreNavbar />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {children}
      </main>
      <StoreFooter />
    </div>
  )
}
