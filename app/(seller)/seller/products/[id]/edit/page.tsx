import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getProductById } from '@/db/queries'
import { ProductForm }    from '@/components/ProductForm'
import { updateProduct }  from '../../actions'
import styles from './edit-product.module.css'

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { id }  = await params
  const product = await getProductById(id)
  return { title: product ? `Edit — ${product.name}` : 'Edit Product' }
}

export default async function EditProductPage({ params }: PageProps) {
  const { id }  = await params
  const product = await getProductById(id)
  if (!product) notFound()

  // Bind the product id so the form submits to updateProduct(id, FormData)
  const updateAction = updateProduct.bind(null, id)

  return (
    <div className={`${styles.page} anim-fade-up`}>
      {/* Back nav */}
      <Link href={`/products/${id}`} className="btn btn-ghost btn-sm" style={{ width: 'fit-content' }}>
        <ArrowLeft size={14} /> Back to Product
      </Link>

      {/* Header */}
      <div>
        <h1 className="page-title">Edit Product</h1>
        <p className="page-subtitle">{product.name} · {product.sku}</p>
      </div>

      {/* Form card */}
      <div className="card">
        <ProductForm action={updateAction} product={product} />
      </div>
    </div>
  )
}
