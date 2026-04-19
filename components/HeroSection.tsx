'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react'
import styles from './HeroSection.module.css'

export function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgElements}>
        <div className={`${styles.particle} ${styles.p1} anim-float`} />
        <div className={`${styles.particle} ${styles.p2} anim-float`} style={{ animationDelay: '-2s' }} />
      </div>

      <div className={styles.content}>
        <div className={`${styles.eyebrow} anim-fade-up`}>
          The Most Trusted B2B Sourcing Platform
        </div>
        
        <h1 className={`${styles.title} anim-fade-up`} style={{ animationDelay: '0.1s' }}>
          Source <span className={styles.gradientText}>Certified Safety</span> Equipment in Minutes
        </h1>
        
        <p className={`${styles.description} anim-fade-up`} style={{ animationDelay: '0.2s' }}>
          The enterprise-grade marketplace for industrial safety, chemical protection, and emergency response solutions. Verified suppliers, bulk pricing, and global logistics.
        </p>

        <div className="flex gap-4 items-center anim-fade-up" style={{ animationDelay: '0.4s' }}>
          <Link href="/products" className="btn btn-primary btn-lg hover-lift">
            Explore Equipment
          </Link>
          <Link href="/rfq" className="btn btn-secondary btn-lg hover-lift">
            Bulk Quotation
          </Link>
        </div>

        <div className={`${styles.trustItems} flex gap-4 mt-8 anim-fade-up`} style={{ animationDelay: '0.4s', borderTop: '1px solid var(--border-default)', paddingTop: '24px' }}>
          <div className="flex items-center gap-2 text-sm text-secondary">
            <ShieldCheck size={16} className="text-accent" />
            <span>ISO Certified Mall</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-secondary">
            <Zap size={16} className="text-accent" />
            <span>Instant Quotations</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-secondary">
            <Globe size={16} className="text-accent" />
            <span>Pan-India Logistics</span>
          </div>
        </div>
      </div>
    </section>
  )
}
