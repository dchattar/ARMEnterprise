import React from 'react'
import { RFQForm } from '@/components/RFQForm'
import { Shield, Headphones, Clock, CheckCircle2 } from 'lucide-react'
import { getProductById } from '@/db/queries'
import { auth } from '@/auth'

interface GlobalRFQPageProps {
  searchParams: Promise<{ productId?: string }>
}

export default async function GlobalRFQPage({ searchParams }: GlobalRFQPageProps) {
  const { productId } = await searchParams
  const session = await auth()
  const isGuest = !session
  
  let productName: string | undefined
  let initialQuantity: number | undefined

  if (productId) {
    const product = await getProductById(productId)
    if (product) {
      productName = product.name
      initialQuantity = product.minOrderQty
    }
  }

  return (
    <div className="global-rfq-page" style={{ padding: '80px 24px', flex: 1, background: 'linear-gradient(135deg, var(--bg-page) 0%, var(--surface-1) 100%)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '80px' }}>
        
        {/* Left Side: Info */}
        <div style={{ flex: '1 1 45%', display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div>
            <h1 className="text-4xl font-bold mb-6">Bulk Sourcing <br /><span className="text-accent">Made Simple.</span></h1>
            <p className="text-lg text-secondary leading-relaxed">
              Submit your requirements and let ARM Enterprise handle the complexity of sourcing, vetting, and logistics. 
              Get competitive quotes from our network of pre-verified safety equipment manufacturers.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <div className="btn-icon" style={{ background: 'var(--accent-bg)', color: 'var(--accent)' }}>
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h4 className="font-bold">Consolidated Sourcing</h4>
                <p className="text-sm text-muted">Include multiple products in one request to simplify your procurement pipeline.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="btn-icon" style={{ background: 'var(--status-info-bg)', color: 'var(--status-info)' }}>
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold">24-Hour Turnaround</h4>
                <p className="text-sm text-muted">Our dedicated sourcing agents respond to all bulk inquiries within one business day.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="btn-icon" style={{ background: 'var(--status-success-bg)', color: 'var(--status-success)' }}>
                <Headphones size={24} />
              </div>
              <div>
                <h4 className="font-bold">Expert Consultation</h4>
                <p className="text-sm text-muted">Unsure about safety standards? Our experts can help you choose the right certifications for your site.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div style={{ flex: '1 1 55%' }}>
          <div className="anim-fade-up">
            <RFQForm 
              productId={productId} 
              productName={productName} 
              initialQuantity={initialQuantity} 
              isGuest={isGuest}
            />
          </div>
        </div>

      </div>
    </div>
  )
}
