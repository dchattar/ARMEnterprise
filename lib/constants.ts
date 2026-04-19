// ─── Product Categories ───────────────────────────────────────────────────────
export const PRODUCT_CATEGORIES = [
  'Personal Protective Equipment',
  'Chemical & Hazmat Protection',
  'Fire Safety & Suppression',
  'Fall Protection',
  'Gas Safety Devices',
  'Respiratory Protection',
  'Electrical Safety',
  'Emergency Response',
] as const

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number]

// ─── Product Units ────────────────────────────────────────────────────────────
export const PRODUCT_UNITS = [
  'piece', 'pair', 'set', 'litre', 'kg', 'metre', 'box',
] as const

export type ProductUnit = (typeof PRODUCT_UNITS)[number]

// ─── Category visual config ───────────────────────────────────────────────────
export interface CategoryConfig {
  color: string
  bg: string
  border: string
  gradient: string
  hex: string
}

const CATEGORY_CONFIG: Record<string, CategoryConfig> = {
  'Personal Protective Equipment': {
    color: '#3B82F6', hex: '59,130,246',
    bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.22)',
    gradient: 'linear-gradient(135deg,rgba(59,130,246,0.14) 0%,rgba(59,130,246,0.04) 100%)',
  },
  'Chemical & Hazmat Protection': {
    color: '#A855F7', hex: '168,85,247',
    bg: 'rgba(168,85,247,0.12)', border: 'rgba(168,85,247,0.22)',
    gradient: 'linear-gradient(135deg,rgba(168,85,247,0.14) 0%,rgba(168,85,247,0.04) 100%)',
  },
  'Fire Safety & Suppression': {
    color: '#EF4444', hex: '239,68,68',
    bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.22)',
    gradient: 'linear-gradient(135deg,rgba(239,68,68,0.14) 0%,rgba(239,68,68,0.04) 100%)',
  },
  'Fall Protection': {
    color: '#F97316', hex: '249,115,22',
    bg: 'rgba(249,115,22,0.12)', border: 'rgba(249,115,22,0.22)',
    gradient: 'linear-gradient(135deg,rgba(249,115,22,0.14) 0%,rgba(249,115,22,0.04) 100%)',
  },
  'Gas Safety Devices': {
    color: '#06B6D4', hex: '6,182,212',
    bg: 'rgba(6,182,212,0.12)', border: 'rgba(6,182,212,0.22)',
    gradient: 'linear-gradient(135deg,rgba(6,182,212,0.14) 0%,rgba(6,182,212,0.04) 100%)',
  },
  'Respiratory Protection': {
    color: '#22C55E', hex: '34,197,94',
    bg: 'rgba(34,197,94,0.12)', border: 'rgba(34,197,94,0.22)',
    gradient: 'linear-gradient(135deg,rgba(34,197,94,0.14) 0%,rgba(34,197,94,0.04) 100%)',
  },
  'Electrical Safety': {
    color: '#F59E0B', hex: '245,158,11',
    bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.22)',
    gradient: 'linear-gradient(135deg,rgba(245,158,11,0.14) 0%,rgba(245,158,11,0.04) 100%)',
  },
  'Emergency Response': {
    color: '#EC4899', hex: '236,72,153',
    bg: 'rgba(236,72,153,0.12)', border: 'rgba(236,72,153,0.22)',
    gradient: 'linear-gradient(135deg,rgba(236,72,153,0.14) 0%,rgba(236,72,153,0.04) 100%)',
  },
}

const FALLBACK_CONFIG: CategoryConfig = {
  color: '#64748B', hex: '100,116,139',
  bg: 'rgba(100,116,139,0.12)', border: 'rgba(100,116,139,0.22)',
  gradient: 'linear-gradient(135deg,rgba(100,116,139,0.14) 0%,rgba(100,116,139,0.04) 100%)',
}

export function getCategoryConfig(category: string): CategoryConfig {
  return CATEGORY_CONFIG[category] ?? FALLBACK_CONFIG
}

// ─── Stock status helper ──────────────────────────────────────────────────────
export function getStockStatus(stockQty: number, minOrderQty: number) {
  if (stockQty === 0)          return { label: 'Out of Stock', color: 'var(--status-danger)', cls: 'danger' }
  if (stockQty <= minOrderQty) return { label: 'Low Stock',    color: 'var(--accent)',         cls: 'warning' }
  return                               { label: 'In Stock',     color: 'var(--status-success)', cls: 'success' }
}

// ─── INR formatter ────────────────────────────────────────────────────────────
export function formatINR(amount: number) {
  return '₹' + amount.toLocaleString('en-IN')
}

export function formatDate(date: Date | null) {
  if (!date) return '—'
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  }).format(date)
}
