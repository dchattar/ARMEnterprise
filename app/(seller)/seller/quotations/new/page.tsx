import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getBuyers, getProducts } from '@/db/queries'
import { QuotationForm } from '@/components/QuotationForm'
import { createQuotation } from '../actions'

export const metadata = { title: 'New Quotation' }

export default async function NewQuotationPage() {
  const [buyers, products] = await Promise.all([getBuyers(), getProducts(500)])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 800 }} className="anim-fade-up">
      <Link href="/quotations" className="btn btn-ghost btn-sm" style={{ width: 'fit-content' }}>
        <ArrowLeft size={14} /> Back to Quotations
      </Link>

      <div>
        <h1 className="page-title">New Quotation Request</h1>
        <p className="page-subtitle">Create a new RFQ on behalf of a buyer</p>
      </div>

      <div className="card">
        <QuotationForm
          action={createQuotation}
          buyers={buyers}
          products={products}
        />
      </div>
    </div>
  )
}
