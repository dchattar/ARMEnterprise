'use client'

import React from 'react'
import Link from 'next/link'
import { HardHat, Flame, Anchor, Wind, Battery, HeartPulse, Droplets, Shield, Zap } from 'lucide-react'
import { PRODUCT_CATEGORIES, getCategoryConfig } from '@/lib/constants'
import styles from './CategoryGrid.module.css'

interface CategoryGridProps {
  categoryCounts: Record<string, number>
}

export function CategoryGrid({ categoryCounts }: CategoryGridProps) {
  // Map categories to their respective icons
  const CAT_ICONS: Record<string, any> = {
    'Personal Protective Equipment': HardHat,
    'Chemical & Hazmat Protection': Droplets,
    'Fire Safety & Suppression': Flame,
    'Fall Protection': Anchor,
    'Gas Safety Devices': Zap,
    'Respiratory Protection': Wind,
    'Electrical Safety': Battery,
    'Emergency Response': HeartPulse,
  }

  return (
    <section className={styles.container}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.title}>Browse by Category</h2>
        <p className={styles.subtitle}>
          Explore our wide range of certified safety solutions tailored for industrial, commercial, and emergency needs.
        </p>
      </div>

      <div className={`${styles.grid} stagger`}>
        {PRODUCT_CATEGORIES.map((cat) => {
          const config = getCategoryConfig(cat)
          const Icon = CAT_ICONS[cat] || Shield
          const count = categoryCounts[cat] || 0

          return (
            <Link 
              key={cat} 
              href={`/products?category=${encodeURIComponent(cat)}`}
              className={`${styles.card} anim-fade-up`}
              style={{ background: config.gradient }}
            >
              <div className={styles.iconWrap}>
                <Icon size={24} />
              </div>
              <div className={styles.catInfo}>
                <span className={styles.countBadge}>{count} Products</span>
                <h3 className={styles.catName}>{cat}</h3>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
