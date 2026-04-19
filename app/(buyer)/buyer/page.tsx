import { auth } from '@/auth'
import { getBuyerDashboardStats } from '@/db/queries'
import { KPICard } from '@/components/KPICard'
import { FileSearch, ShoppingBag, Package, MessageCircle, ArrowRight, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import styles from './buyer.module.css'

export const metadata = { title: 'Buyer Overview' }

export default async function BuyerOverviewPage() {
  const session = await auth()
  const userId = (session?.user as any)?.id
  const stats = await getBuyerDashboardStats(userId)

  const firstName = session?.user?.name?.split(' ')[0] ?? 'there'

  return (
    <div className={`${styles.page} anim-fade-up`}>
      <header className={styles.header}>
        <div>
          <h1 className="page-title">Welcome back, {firstName}</h1>
          <p className="page-subtitle">Track your sourcing requests and industrial orders here.</p>
        </div>
        <div className={styles.badge}>
            <ShieldCheck size={16} className="text-success" />
            <span>Verified Sourcing Account</span>
        </div>
      </header>

      <div className="grid-3 stagger mb-10">
        <KPICard
          title="Active RFQs"
          value={String(stats.activeRFQs)}
          subtitle="Awaiting seller response"
          icon={FileSearch}
          color="purple"
        />
        <KPICard
          title="In Transit"
          value={String(stats.activeOrders)}
          subtitle="Orders being processed"
          icon={Package}
          color="blue"
        />
        <KPICard
          title="Total Orders"
          value={String(stats.totalOrders)}
          subtitle="Full purchase history"
          icon={ShoppingBag}
          color="green"
        />
      </div>

      <div className="grid-2 stagger">
        <div className="card">
          <div className="card-header flex justify-between items-center">
            <h3 className="card-title">Quick Actions</h3>
          </div>
          <div className="flex flex-col gap-3 mt-4">
            <Link href="/products" className="btn btn-secondary flex justify-between items-center">
               <span className="flex items-center gap-2"><Package size={18} /> Browse Equipment Catalog</span>
               <ArrowRight size={16} />
            </Link>
            <Link href="/rfq" className="btn btn-secondary flex justify-between items-center">
               <span className="flex items-center gap-2"><FileSearch size={18} /> Submit New Bulk RFQ</span>
               <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Latest Communication</h3>
          </div>
          <div className="flex flex-col items-center justify-center p-8 text-center bg-surface-subtle rounded-lg mt-4">
            <MessageCircle size={32} className="text-disabled mb-3" />
            <p className="text-sm text-secondary font-medium">No new unread messages</p>
            <Link href="/buyer/messages" className="text-accent text-xs mt-2 underline">View inbox history</Link>
          </div>
        </div>
      </div>

      <section className="mt-12 bg-surface-2 p-8 rounded-2xl border border-divider">
        <h2 className="text-xl font-bold mb-4">Why Source with ARM Enterprise?</h2>
        <div className="grid-3 gap-6">
            <div className="flex flex-col gap-2">
                <h4 className="font-bold text-sm">Industrial Logistics</h4>
                <p className="text-xs text-muted">Specialized handling for heavy machinery and hazmat safety equipment.</p>
            </div>
            <div className="flex flex-col gap-2">
                <h4 className="font-bold text-sm">Escrow Protection</h4>
                <p className="text-xs text-muted">Your funds are held securely until you confirm the technical inspection.</p>
            </div>
            <div className="flex flex-col gap-2">
                <h4 className="font-bold text-sm">Direct Factory Access</h4>
                <p className="text-xs text-muted">Connect with ISO-certified manufacturers across safety verticals.</p>
            </div>
        </div>
      </section>
    </div>
  )
}
