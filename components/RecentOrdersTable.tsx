import Link from 'next/link'
import { getRecentOrders } from '@/db/queries'
import { StatusBadge } from './StatusBadge'
import { ArrowUpRight } from 'lucide-react'
import styles from './RecentOrdersTable.module.css'

function formatINR(amount: number) {
  return '₹' + amount.toLocaleString('en-IN')
}

function formatDate(date: Date | null) {
  if (!date) return '—'
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(date)
}

export async function RecentOrdersTable() {
  const orders = await getRecentOrders(6)

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Recent Orders</h2>
        <Link href="/orders" className="btn btn-ghost btn-sm">
          View all <ArrowUpRight size={13} />
        </Link>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Order #</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Amount</th>
              <th>Date</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className={styles.empty}>No orders yet</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <span className={`${styles.orderNum} monospace`}>{order.orderNumber}</span>
                  </td>
                  <td>
                    <div>
                      <p className={styles.buyerName}>{order.buyerName ?? '—'}</p>
                      <p className={styles.buyerCompany}>{order.buyerCompany ?? ''}</p>
                    </div>
                  </td>
                  <td><StatusBadge status={order.status} /></td>
                  <td><StatusBadge status={order.paymentStatus} /></td>
                  <td><span className={styles.amount}>{formatINR(order.total)}</span></td>
                  <td><span className={styles.date}>{formatDate(order.createdAt)}</span></td>
                  <td>
                    <Link href={`/orders/${order.id}`} className="btn btn-ghost btn-sm btn-icon">
                      <ArrowUpRight size={14} />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
