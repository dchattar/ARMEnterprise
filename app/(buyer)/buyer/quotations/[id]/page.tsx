import { auth } from '@/auth'
import { getQuotationDetail } from '@/db/queries'
import { notFound } from 'next/navigation'
import { StatusBadge } from '@/components/StatusBadge'
import { ChatWindow } from '@/components/ChatWindow'
import { ArrowLeft, Clock, FileText, CheckCircle, Package } from 'lucide-react'
import Link from 'next/link'
import { formatINR } from '@/lib/constants'

interface QuotationDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function BuyerQuotationDetailPage({ params }: QuotationDetailPageProps) {
  const { id } = await params
  const session = await auth()
  const currentUserId = (session?.user as any)?.id
  const quote = await getQuotationDetail(id)

  if (!quote || quote.buyerId !== currentUserId) {
    return notFound()
  }

  const items = JSON.parse(quote.items || '[]')
  const lastResponse = quote.responses[0] // responses are desc by date

  return (
    <div className="anim-fade-up">
      <Link href="/buyer/quotations" className="btn btn-ghost btn-sm mb-6 -ml-2">
        <ArrowLeft size={16} /> Back to My Quotations
      </Link>

      <div className="flex gap-8 items-start">
        <div className="flex-1 flex flex-col gap-8">
          {/* Main Info */}
          <section className="card">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-3">
                  {quote.rfqNumber}
                  <StatusBadge status={quote.status} />
                </h1>
                <p className="text-sm text-secondary mt-1">Submitted on {new Date(quote.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="bg-surface-subtle p-6 rounded-xl border border-divider">
              <h4 className="text-sm font-bold uppercase text-muted mb-4">Inquiry Items</h4>
              <div className="flex flex-col gap-4">
                {items.map((item: any, i: number) => (
                  <div key={i} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-surface-2 rounded flex items-center justify-center">
                        <Package size={20} className="text-disabled" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">Product SKU: {item.productId}</p>
                        <p className="text-xs text-muted">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {quote.notes && (
                <div className="mt-6">
                    <h4 className="text-sm font-bold uppercase text-muted mb-2">My Notes</h4>
                    <p className="text-sm text-secondary leading-relaxed bg-surface-2 p-4 rounded-lg italic">
                        "{quote.notes}"
                    </p>
                </div>
            )}
          </section>

          {/* Seller Response */}
          {lastResponse ? (
            <section className="card" style={{ border: '2px solid var(--status-success)', background: 'rgba(var(--status-success-rgb), 0.02)' }}>
              <div className="flex items-center gap-2 mb-4 text-success font-bold">
                <CheckCircle size={20} />
                <h3>Seller Proposal Received</h3>
              </div>
              
              <div className="flex justify-between items-center p-6 bg-surface-1 rounded-xl border border-divider">
                <div>
                   <p className="text-xs text-muted uppercase font-bold mb-1">Proposed Price</p>
                   <p className="text-3xl font-extrabold text-accent">{formatINR(lastResponse.totalAmount!)}</p>
                </div>
                {quote.validUntil && (
                    <div className="text-right">
                        <p className="text-xs text-muted uppercase font-bold mb-1">Offer Valid Until</p>
                        <p className="text-sm font-bold">{new Date(quote.validUntil).toLocaleDateString()}</p>
                    </div>
                )}
              </div>

              {lastResponse.notes && (
                <div className="mt-4 p-4 bg-surface-subtle rounded-lg">
                    <p className="text-xs font-bold text-muted uppercase mb-1">Seller Remark</p>
                    <p className="text-sm text-secondary">{lastResponse.notes}</p>
                </div>
              )}
            </section>
          ) : (
            <section className="card text-center py-12">
               <Clock size={48} className="text-disabled mx-auto mb-4" />
               <h3 className="font-bold">Awaiting Seller Response</h3>
               <p className="text-sm text-secondary max-width-400 mx-auto mt-2">
                 The seller has been notified. You can use the chat on the right to provide additional details or negotiate.
               </p>
            </section>
          )}
        </div>

        {/* Chat / Negotiation */}
        <div className="sticky top-8" style={{ width: '400px' }}>
            <ChatWindow 
                relatedQuotationId={quote.id}
                recipientId={lastResponse?.sellerId || 'admin'} // Fallback to admin if no response yet
                currentUserId={currentUserId}
                title={`Negotiating ${quote.rfqNumber}`}
            />
            <div className="mt-4 p-4 bg-surface-2 rounded-xl border border-divider">
                <h4 className="text-xs font-bold uppercase text-muted mb-2">Status Timeline</h4>
                <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-success" />
                        <span className="text-xs text-secondary">RFQ Submitted</span>
                    </div>
                    {lastResponse && (
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-accent" />
                            <span className="text-xs text-secondary">Proposal Sent by Seller</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}
