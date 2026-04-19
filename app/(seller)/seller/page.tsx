import { Suspense } from 'react'
import {
  DollarSign, ShoppingCart, FileText, Package,
} from 'lucide-react'
import { KPICard }            from '@/components/KPICard'
import { RecentOrdersTable }  from '@/components/RecentOrdersTable'
import { RevenueChart }       from '@/components/RevenueChart'
import { getDashboardStats }  from '@/db/queries'
import { auth }               from '@/auth'
import styles                 from './dashboard.module.css'

export const metadata = { title: 'Dashboard' }

function formatINR(n: number) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`
  if (n >= 1000)   return `₹${(n / 1000).toFixed(1)}k`
  return `₹${n}`
}

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export default async function DashboardPage() {
  const [session, stats] = await Promise.all([
    auth(),
    getDashboardStats(),
  ])

  const firstName = session?.user?.name?.split(' ')[0] ?? 'there'
  const today = new Intl.DateTimeFormat('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  }).format(new Date())

  return (
    <div className={`${styles.page} anim-fade-up`}>
      {/* Page header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className="page-title">
            {greeting()}, {firstName} 👋
          </h1>
          <p className="page-subtitle">{today} · Here's what's happening today</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className={`grid-4 stagger ${styles.kpiGrid}`}>
        <KPICard
          title="Total Revenue"
          value={formatINR(stats.totalRevenue)}
          subtitle="All-time paid invoices"
          icon={DollarSign}
          color="amber"
          trend={{ value: 12.5, label: 'vs last month' }}
        />
        <KPICard
          title="Total Orders"
          value={String(stats.totalOrders)}
          subtitle={`${stats.activeOrders} active`}
          icon={ShoppingCart}
          color="blue"
          trend={{ value: 8.3, label: 'vs last month' }}
        />
        <KPICard
          title="Quotations"
          value={String(stats.totalQuotations)}
          subtitle={`${stats.pendingQuotations} awaiting response`}
          icon={FileText}
          color="purple"
          trend={{ value: -2, label: 'vs last week' }}
        />
        <KPICard
          title="Products"
          value={String(stats.totalProducts)}
          subtitle="Active in catalog"
          icon={Package}
          color="green"
        />
      </div>

      {/* Content grid */}
      <div className={styles.contentGrid}>
        {/* Recent orders — takes 60% width */}
        <div className={styles.ordersCol}>
          <Suspense fallback={<div className="skeleton" style={{ height: 380 }} />}>
            <RecentOrdersTable />
          </Suspense>
        </div>

        {/* Revenue chart — takes 40% width */}
        <div className={styles.chartCol}>
          <RevenueChart />
        </div>
      </div>

      {/* Quick stats row */}
      <div className={`grid-3 stagger ${styles.statsRow}`}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Order Status Breakdown</h3>
          </div>
          <div className={styles.breakdownList}>
            {[
              { label: 'Delivered',  value: '1', color: 'var(--status-success)' },
              { label: 'Shipped',    value: '1', color: 'var(--status-cyan)' },
              { label: 'Processing', value: '1', color: 'var(--status-purple)' },
              { label: 'Confirmed',  value: '1', color: 'var(--status-info)' },
              { label: 'Draft',      value: '1', color: 'var(--text-muted)' },
            ].map(({ label, value, color }) => (
              <div key={label} className={styles.breakdownItem}>
                <span className={styles.breakdownDot} style={{ background: color }} />
                <span className={styles.breakdownLabel}>{label}</span>
                <span className={styles.breakdownVal}>{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Quotation Pipeline</h3>
          </div>
          <div className={styles.pipelineList}>
            {[
              { label: 'Pending',    value: stats.pendingQuotations, pct: 33 },
              { label: 'Responded',  value: 1,                       pct: 33 },
              { label: 'Accepted',   value: 1,                       pct: 33 },
            ].map(({ label, value, pct }) => (
              <div key={label} className={styles.pipelineItem}>
                <div className={styles.pipelineHeader}>
                  <span>{label}</span>
                  <span className={styles.pipelineCount}>{value}</span>
                </div>
                <div className={styles.pipelineBar}>
                  <div
                    className={styles.pipelineFill}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Payment Summary</h3>
          </div>
          <div className={styles.payList}>
            {[
              { label: 'Collected',  value: '₹39,412', color: 'var(--status-success)' },
              { label: 'Pending',    value: '₹38,940', color: 'var(--accent)' },
              { label: 'Overdue',    value: '₹0',       color: 'var(--status-danger)' },
            ].map(({ label, value, color }) => (
              <div key={label} className={styles.payItem}>
                <span className={styles.payLabel}>{label}</span>
                <span className={styles.payValue} style={{ color }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
