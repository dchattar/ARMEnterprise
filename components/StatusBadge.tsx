import styles from './StatusBadge.module.css'

type Status =
  | 'draft' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  | 'pending' | 'responded' | 'accepted' | 'rejected' | 'expired'
  | 'paid' | 'overdue' | 'refunded' | 'partial'
  | 'active' | 'inactive'

const MAP: Record<Status, { label: string; cls: string }> = {
  draft:       { label: 'Draft',        cls: 'muted'   },
  confirmed:   { label: 'Confirmed',    cls: 'blue'    },
  processing:  { label: 'Processing',   cls: 'purple'  },
  shipped:     { label: 'Shipped',      cls: 'cyan'    },
  delivered:   { label: 'Delivered',    cls: 'green'   },
  cancelled:   { label: 'Cancelled',    cls: 'danger'  },
  pending:     { label: 'Pending',      cls: 'amber'   },
  responded:   { label: 'Responded',    cls: 'blue'    },
  accepted:    { label: 'Accepted',     cls: 'green'   },
  rejected:    { label: 'Rejected',     cls: 'danger'  },
  expired:     { label: 'Expired',      cls: 'muted'   },
  paid:        { label: 'Paid',         cls: 'green'   },
  overdue:     { label: 'Overdue',      cls: 'danger'  },
  refunded:    { label: 'Refunded',     cls: 'muted'   },
  partial:     { label: 'Partial',      cls: 'amber'   },
  active:      { label: 'Active',       cls: 'green'   },
  inactive:    { label: 'Inactive',     cls: 'muted'   },
}

export function StatusBadge({ status }: { status: Status | string }) {
  const config = MAP[status as Status] ?? { label: status, cls: 'muted' }
  return (
    <span className={`${styles.badge} ${styles[config.cls]}`}>
      <span className={styles.dot} />
      {config.label}
    </span>
  )
}
