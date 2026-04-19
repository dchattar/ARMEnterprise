'use client'

import React from 'react'
import styles from './TrustBar.module.css'

const stats = [
  { value: '2,500+', label: 'Certified Products' },
  { value: '500+',   label: 'Verified Sellers' },
  { value: '10 Days', label: 'Avg. Lead Time' },
  { value: '24/7',    label: 'Safety Support' },
]

export function TrustBar() {
  return (
    <div className={styles.trustBar}>
      <div className={styles.inner}>
        {stats.map((item, i) => (
          <React.Fragment key={item.label}>
            <div className={`${styles.item} anim-fade-up`} style={{ animationDelay: `${i * 0.1}s` }}>
              <span className={styles.value}>{item.value}</span>
              <span className={styles.label}>{item.label}</span>
            </div>
            {i < stats.length - 1 && <div className={styles.divider} />}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
