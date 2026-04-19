import { auth } from '@/auth'
import { getConversations, getBuyerQuotations } from '@/db/queries'
import { MessageSquare, ArrowRight, User, FileText, Clock } from 'lucide-react'
import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'

export const metadata = { title: 'Messages' }

export default async function BuyerMessagesPage() {
  const session = await auth()
  const userId = (session?.user as any)?.id
  const convos = await getConversations(userId)
  const quotes = await getBuyerQuotations(userId)

  // Map conversations to quotations if linked
  const convoList = convos.map(c => {
    const relatedQuote = quotes.find(q => q.id === c.relatedQuotationId)
    return {
        ...c,
        relatedQuote
    }
  })

  return (
    <div className="anim-fade-up px-2">
      <header className="page-header">
        <div>
          <h1 className="page-title">Messages</h1>
          <p className="page-subtitle">Managed negotiations and communications for your RFQs.</p>
        </div>
      </header>

      {convoList.length === 0 ? (
        <div className="empty-state card py-20">
          <MessageSquare size={48} className="text-disabled mb-4" />
          <h3>No active conversations</h3>
          <p className="text-secondary max-width-400 mx-auto mt-2">
            Messages will appear here once you initiate a negotiation or receive a response to your quotations.
          </p>
          <Link href="/buyer/quotations" className="btn btn-secondary mt-6">
            View My Quotations
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {convoList.map((c) => (
            <Link 
                key={c.id} 
                href={c.relatedQuotationId ? `/buyer/quotations/${c.relatedQuotationId}` : '#'} 
                className="card hover-lift flex items-center justify-between p-6 transition-all"
                style={{ textDecoration: 'none' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent-bg flex items-center justify-center text-accent">
                   <MessageSquare size={24} />
                </div>
                <div>
                   <h3 className="font-bold text-primary flex items-center gap-2">
                    {c.subject || 'Negotiation Thread'}
                    {c.relatedQuote && (
                        <span className="badge" style={{ backgroundColor: 'var(--surface-2)', color: 'var(--text-muted)' }}>
                            {c.relatedQuote.rfqNumber}
                        </span>
                    )}
                   </h3>
                   <div className="flex items-center gap-4 mt-1 text-sm text-secondary">
                      <span className="flex items-center gap-1">
                        <Clock size={14} /> 
                        {c.lastMessageAt ? formatDistanceToNow(new Date(c.lastMessageAt), { addSuffix: true }) : 'No messages'}
                      </span>
                      {c.relatedQuote && (
                        <span className="flex items-center gap-1 text-accent">
                          <FileText size={14} /> Active Negotiation
                        </span>
                      )}
                   </div>
                </div>
              </div>
              <ArrowRight size={20} className="text-disabled" />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
