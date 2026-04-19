'use client'

import { useTransition } from 'react'
import { deleteProduct, toggleProductStatus } from '../actions'
import { Trash2, PowerOff, Power, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface DeleteButtonProps {
  productId: string
  productName: string
}

export function DeleteButton({ productId, productName }: DeleteButtonProps) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  function handleDelete() {
    if (!confirm(`Delete "${productName}"? This cannot be undone.`)) return
    startTransition(async () => {
      await deleteProduct(productId)
    })
  }

  return (
    <button
      id="delete-product-btn"
      className="btn btn-danger btn-sm"
      onClick={handleDelete}
      disabled={isPending}
    >
      {isPending ? <Loader2 size={14} className="spinner" /> : <Trash2 size={14} />}
      Delete
    </button>
  )
}

interface ToggleStatusButtonProps {
  productId: string
  currentStatus: string
}

export function ToggleStatusButton({ productId, currentStatus }: ToggleStatusButtonProps) {
  const [isPending, startTransition] = useTransition()

  function handleToggle() {
    startTransition(async () => {
      await toggleProductStatus(productId, currentStatus)
    })
  }

  const isActive = currentStatus === 'active'

  return (
    <button
      id="toggle-status-btn"
      className={`btn btn-sm ${isActive ? 'btn-secondary' : 'btn-ghost'}`}
      onClick={handleToggle}
      disabled={isPending}
    >
      {isPending
        ? <Loader2 size={14} className="spinner" />
        : isActive
        ? <PowerOff size={14} />
        : <Power size={14} />
      }
      {isActive ? 'Deactivate' : 'Activate'}
    </button>
  )
}
