import { auth } from '@/auth'
import { getBuyerOrders } from '@/db/queries'
import { StatusBadge } from '@/components/StatusBadge'
import { ShoppingBag, Package, Truck, ArrowRight, DollarSign } from 'lucide-react'
import Link from 'next/link'
import { formatINR } from '@/lib/constants'

export const metadata = { title: 'My Orders' }

export default async function BuyerOrdersPage() {
  const session = await auth()
  const userId = (session?.user as any)?.id
  const orders = await getBuyerOrders(userId)

  return (
    <div className="anim-fade-up">
      <header className="page-header">
        <div>
          <h1 className="page-title">My Orders</h1>
          <p className="page-subtitle">Track your shipments and manage payments for industrial safety equipment.</p>
        </div>
      </header>

      {orders.length === 0 ? (
        <div className="empty-state card">
          <ShoppingBag size={48} className="text-disabled mb-4" />
          <h3>No orders yet</h3>
          <p className="text-secondary max-width-400 mx-auto mt-2">
            Once your quotations are accepted and converted into orders, they will appear here for tracking.
          </p>
          <Link href="/buyer/quotations" className="btn btn-secondary mt-6">
            View My Quotations
          </Link>
        </div>
      ) : (
        <div className="card" style={{ padding: 0 }}>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Order Number</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Total Amount</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="font-bold">{o.orderNumber}</td>
                    <td><StatusBadge status={o.status} /></td>
                    <td>
                        <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${o.paymentStatus === 'paid' ? 'bg-success' : 'bg-amber'}`} />
                            <span className="text-sm capitalize">{o.paymentStatus}</span>
                        </div>
                    </td>
                    <td className="font-bold">{formatINR(o.total)}</td>
                    <td className="text-sm text-secondary">
                        {new Date(o.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <Link 
                        href={`/buyer/orders/${o.id}`} 
                        className="btn btn-ghost btn-sm"
                      >
                        Track Order
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
