import { auth } from '@/auth'
import { getBuyerQuotations } from '@/db/queries'
import { StatusBadge } from '@/components/StatusBadge'
import { FileSearch, Clock, ArrowRight, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'

export const metadata = { title: 'My Quotations' }

export default async function BuyerQuotationsPage() {
  const session = await auth()
  const userId = (session?.user as any)?.id
  const quotes = await getBuyerQuotations(userId)

  return (
    <div className="anim-fade-up">
      <header className="page-header">
        <div>
          <h1 className="page-title">My Quotations</h1>
          <p className="page-subtitle">Manage your active sourcing requests and track seller responses.</p>
        </div>
        <Link href="/rfq" className="btn btn-primary">
          New RFQ
        </Link>
      </header>

      {quotes.length === 0 ? (
        <div className="empty-state card">
          <FileSearch size={48} className="text-disabled mb-4" />
          <h3>No active quotations</h3>
          <p className="text-secondary max-width-400 mx-auto mt-2">
            You haven't submitted any RFQs yet. Browse the catalog to start sourcing industrial safety equipment.
          </p>
          <Link href="/products" className="btn btn-secondary mt-6">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="card" style={{ padding: 0 }}>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>RFQ Number</th>
                  <th>Status</th>
                  <th>Submitted</th>
                  <th>Items</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {quotes.map((q) => {
                  const items = JSON.parse(q.items || '[]')
                  return (
                    <tr key={q.id}>
                      <td className="font-bold">{q.rfqNumber}</td>
                      <td><StatusBadge status={q.status} /></td>
                      <td className="text-sm text-secondary">
                        {formatDistanceToNow(new Date(q.createdAt), { addSuffix: true })}
                      </td>
                      <td className="text-sm">
                        {items.length} {items.length === 1 ? 'item' : 'items'}
                      </td>
                      <td>
                        <Link 
                          href={`/buyer/quotations/${q.id}`} 
                          className="btn btn-ghost btn-sm flex items-center gap-2"
                        >
                          View Details <ArrowRight size={14} />
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
