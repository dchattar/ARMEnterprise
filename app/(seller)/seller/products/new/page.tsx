import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ProductForm } from '@/components/ProductForm'
import { createProduct } from '../actions'
import styles from './new-product.module.css'

export const metadata = { title: 'Add Product' }

export default function NewProductPage() {
  return (
    <div className={`${styles.page} anim-fade-up`}>
      {/* Back nav */}
      <Link href="/products" className="btn btn-ghost btn-sm" style={{ width: 'fit-content' }}>
        <ArrowLeft size={14} /> Back to Products
      </Link>

      {/* Header */}
      <div>
        <h1 className="page-title">Add New Product</h1>
        <p className="page-subtitle">Fill in the details below to add a product to the catalog</p>
      </div>

      {/* Form card */}
      <div className="card">
        <ProductForm action={createProduct} />
      </div>
    </div>
  )
}
