import React from 'react'
import { notFound } from 'next/navigation'
import { getPublicProductById } from '@/db/queries'
import { formatINR, getStockStatus } from '@/lib/constants'
import { RFQForm } from '@/components/RFQForm'
import { StatusBadge } from '@/components/StatusBadge'
import { ArrowLeft, ShieldCheck, Truck, Package, Info } from 'lucide-react'
import Link from 'next/link'

interface ProductDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params
  const product = await getPublicProductById(id)

  if (!product) {
    return notFound()
  }

  const images = JSON.parse(product.images || '[]')
  const mainImage = images[0] || 'https://images.unsplash.com/photo-1599819177626-b50f9dd21c9b?q=80&w=800&auto=format&fit=crop'
  const stock = getStockStatus(product.stockQty, product.minOrderQty)

  return (
    <div className="store-pdp" style={{ padding: '60px 24px', flex: 1 }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Navigation */}
        <Link href="/products" className="btn btn-ghost btn-sm mb-8" style={{ paddingLeft: 0 }}>
          <ArrowLeft size={16} />
          Back to Catalog
        </Link>

        <div className="flex gap-12">
          {/* Images */}
          <div style={{ flex: '1 1 50%' }}>
            <div className="card" style={{ padding: 0, overflow: 'hidden', background: 'var(--surface-2)', aspectRatio: '1/1', display: 'flex', alignItems: 'center', justifyItems: 'center' }}>
              <img src={mainImage} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            {images.length > 1 && (
              <div className="flex gap-4 mt-4">
                {images.map((img: string, i: number) => (
                  <div key={i} className="card" style={{ width: '80px', height: '80px', padding: 0, opacity: i === 0 ? 1 : 0.5 }}>
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info & RFQ */}
          <div style={{ flex: '1 1 50%', display: 'flex', flexDirection: 'column', gap: 32 }}>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <StatusBadge status={stock.cls as any} />
                <span className="text-sm text-disabled monospace">SKU: {product.sku}</span>
              </div>
              
              <h1 className="text-3xl font-bold">{product.name}</h1>
              <p className="text-secondary text-lg leading-relaxed">
                {product.description || 'No detailed description available for this safety product yet.'}
              </p>

              <div className="divider" />

              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-accent">{formatINR(product.price)}</span>
                <span className="text-secondary">/ {product.unit}</span>
              </div>
              
              <div className="flex gap-4 mt-2">
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Package size={14} />
                  <span>Min. Order: {product.minOrderQty} {product.unit}s</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-success">
                  <ShieldCheck size={14} />
                  <span>ISO Certified Quality</span>
                </div>
              </div>
            </div>

            {/* RFQ Panel */}
            <RFQForm 
              productId={product.id} 
              productName={product.name} 
              initialQuantity={product.minOrderQty} 
            />

            {/* Trust Signals */}
            <div className="card" style={{ background: 'var(--surface-2)', border: '1px solid var(--border-strong)' }}>
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <Truck size={20} className="text-accent mt-1" />
                  <div>
                    <h4 className="font-bold text-sm">Industrial Logistics</h4>
                    <p className="text-xs text-muted">We handle specialized transport for hazmat and oversized safety equipment.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Info size={20} className="text-accent mt-1" />
                  <div>
                    <h4 className="font-bold text-sm">Technical Support</h4>
                    <p className="text-xs text-muted">Need a site survey? Our safety consultants can help define your requirements.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
