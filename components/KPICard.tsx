import { TrendingUp, TrendingDown } from 'lucide-react'
import styles from './KPICard.module.css'
import type { LucideIcon } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string
  subtitle?: string
  icon: LucideIcon
  color?: 'amber' | 'blue' | 'green' | 'purple'
  trend?: { value: number; label: string }
}

export function KPICard({
  title, value, subtitle, icon: Icon, color = 'amber', trend,
}: KPICardProps) {
  const up = trend && trend.value >= 0

  return (
    <div className={`${styles.card} ${styles[color]}`}>
      <div className={styles.header}>
        <div className={styles.iconWrap}>
          <Icon size={20} strokeWidth={2} />
        </div>
        {trend && (
          <span className={`${styles.trend} ${up ? styles.trendUp : styles.trendDown}`}>
            {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(trend.value)}%
          </span>
        )}
      </div>
      <div className={styles.body}>
        <p className={styles.value}>{value}</p>
        <p className={styles.title}>{title}</p>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </div>
  )
}
