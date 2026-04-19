import React from 'react'
import { HeroSection } from '@/components/HeroSection'
import { TrustBar } from '@/components/TrustBar'
import { CategoryGrid } from '@/components/CategoryGrid'
import { StoreProductCard } from '@/components/StoreProductCard'
import { getProductCountByCategory, getFeaturedProducts } from '@/db/queries'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const revalidate = 3600 // Revalidate every hour

export default async function StoreHomePage() {
  const [categoryCountsRaw, featuredProducts] = await Promise.all([
    getProductCountByCategory(),
    getFeaturedProducts(8)
  ])

  // Map raw DB count array to Record<string, number>
  const categoryCounts = categoryCountsRaw.reduce((acc, curr) => {
    acc[curr.category] = curr.count
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="store-home">
      <HeroSection />
      <TrustBar />
      
      <CategoryGrid categoryCounts={categoryCounts} />

      {/* Featured Products Section */}
      <section style={{ padding: '80px 24px', background: 'var(--surface-subtle)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl font-bold">Featured Equipment</h2>
              <p className="text-secondary">Explore our most popular safety and industrial solutions.</p>
            </div>
            <Link href="/products" className="btn btn-ghost hover-lift">
              View All Products
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-4 stagger">
            {featuredProducts.length > 0 ? (
              featuredProducts.map(product => (
                <div key={product.id} className="anim-fade-up">
                  <StoreProductCard product={product} />
                </div>
              ))
            ) : (
              <div className="empty-state">No featured products found.</div>
            )}
          </div>
        </div>
      </section>

      {/* Why ARM Enterprise */}
      <section style={{ padding: '100px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 className="text-3xl font-bold mb-6">Why Sourcing Teams Choose ARM</h2>
          <p className="text-lg text-secondary mb-12">
            We bridge the gap between global safety standards and local industrial needs with a platform built for speed, transparency, and trust.
          </p>
          
          <div className="grid-3 stagger">
            <div className="card anim-fade-up">
              <h3 className="font-bold mb-2">Verified Suppliers</h3>
              <p className="text-sm text-muted">Every seller is vetted for ISO compliance and technical capability.</p>
            </div>
            <div className="card anim-fade-up">
              <h3 className="font-bold mb-2">Tiered Pricing</h3>
              <p className="text-sm text-muted">Direct factory pricing with bulk discounts for large-scale procurement.</p>
            </div>
            <div className="card anim-fade-up">
              <h3 className="font-bold mb-2">Secure Payments</h3>
              <p className="text-sm text-muted">Multi-layer protection for all domestic and international transactions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ 
        padding: '100px 24px', 
        background: 'linear-gradient(135deg, var(--surface-1) 0%, var(--bg-page) 100%)',
        textAlign: 'center',
        borderTop: '1px solid var(--border-default)'
      }}>
        <div className="anim-fade-up">
          <h2 className="text-2xl font-bold mb-4">Ready to Modernize Your Sourcing?</h2>
          <p className="text-secondary mb-8 max-width-600 mx-auto">
            Join thousands of enterprises sourcing safety gear with ARM Enterprise.
          </p>
          <div className="flex gap-4 items-center justify-center">
            <Link href="/register" className="btn btn-primary btn-lg">Create Free Account</Link>
            <Link href="/rfq" className="btn btn-secondary btn-lg">Submit Bulk Inquiry</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
