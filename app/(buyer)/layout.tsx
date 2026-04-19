import { auth } from '@/auth'
import { BuyerShell } from '@/components/BuyerShell'
import { redirect } from 'next/navigation'

export default async function BuyerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  // Safety check (redundant with middleware but good for types)
  if (!session || (session.user as any).role !== 'buyer') {
    // If an admin somehow lands here, redirect to seller
    if ((session?.user as any).role === 'admin' || (session?.user as any).role === 'seller') {
        redirect('/seller')
    }
  }

  return (
    <BuyerShell
      userName={session?.user?.name ?? 'Customer'}
      userEmail={session?.user?.email ?? ''}
      userCompany={(session?.user as { company?: string })?.company ?? 'Personal Account'}
    >
      {children}
    </BuyerShell>
  )
}
