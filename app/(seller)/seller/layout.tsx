import { auth } from '@/auth'
import { AppShell } from '@/components/AppShell'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  return (
    <AppShell
      userName={session?.user?.name ?? 'User'}
      userEmail={session?.user?.email ?? ''}
      userRole={(session?.user as { role?: string })?.role ?? 'admin'}
      userCompany={(session?.user as { company?: string })?.company ?? 'ARM Enterprise'}
    >
      {children}
    </AppShell>
  )
}
