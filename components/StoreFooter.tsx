import React from 'react'
import Link from 'next/link'
import { Shield, Mail, Phone, MapPin, Globe, Share2, ExternalLink, ArrowRight } from 'lucide-react'
import styles from './StoreFooter.module.css'

export function StoreFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.logo}>
            <img 
              src="/logo.jpg" 
              alt="ARM Logo" 
              style={{ height: '32px', width: '32px', objectFit: 'contain', borderRadius: '4px' }} 
            />
            <span>ARM ENTERPRISE</span>
          </div>
          <p className={styles.desc}>
            The global benchmark for industrial safety procurement. Providing certified protection solutions to enterprises worldwide since 2012.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="btn-icon"><Globe size={18} /></Link>
            <Link href="#" className="btn-icon"><Share2 size={18} /></Link>
            <Link href="#" className="btn-icon"><ExternalLink size={18} /></Link>
          </div>
        </div>

        {/* Categories */}
        <div className={styles.col}>
          <h4>Solutions</h4>
          <div className={styles.links}>
            <Link href="/products?category=PPE" className={styles.link}>Personal Protection</Link>
            <Link href="/products?category=Fire" className={styles.link}>Fire Suppression</Link>
            <Link href="/products?category=Chemical" className={styles.link}>Hazmat Safety</Link>
            <Link href="/products?category=Electrical" className={styles.link}>Electrical Safety</Link>
          </div>
        </div>

        {/* Support */}
        <div className={styles.col}>
          <h4>Marketplace</h4>
          <div className={styles.links}>
            <Link href="/products" className={styles.link}>All Products</Link>
            <Link href="/rfq" className={styles.link}>Bulk Sourcing</Link>
            <Link href="/register" className={styles.link}>Seller Registration</Link>
            <Link href="/login" className={styles.link}>Buyer Portal</Link>
          </div>
        </div>

        {/* Contact */}
        <div className={styles.col}>
          <h4>Stay Connected</h4>
          <div className={styles.newsletter}>
            <p className="text-sm text-secondary">Get safety standards updates and new arrivals in your inbox.</p>
            <div className={styles.inputGroup}>
              <input type="email" placeholder="Email Address" className="input" style={{ height: '40px' }} />
              <button className="btn btn-primary" style={{ padding: '0 12px' }}>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-3 mt-8">
            <div className="flex items-center gap-3 text-sm">
              <Phone size={14} className="text-accent" />
              <span>+91 1800-SAFE-ARM</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail size={14} className="text-accent" />
              <span>sourcing@armenterprise.com</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2026 ARM Enterprise Sourcing Ltd. Built to Safety ISO 45001 Standards.</p>
        <div className={styles.trustBadges}>
          <span className="text-xs">GSTIN: 27AABCM1234F1Z5</span>
          <span className="text-xs">Udyam Certified</span>
          <span className="text-xs">Trade Assurance</span>
        </div>
      </div>
    </footer>
  )
}
