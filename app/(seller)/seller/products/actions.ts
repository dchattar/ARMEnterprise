'use server'

import { db } from '@/db'
import { products } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'

function parseCerts(raw: string | null): string {
  if (!raw) return '[]'
  const items = raw.split(',').map((s) => s.trim()).filter(Boolean)
  return JSON.stringify(items)
}

// ─── Create ───────────────────────────────────────────────────────────────────
export async function createProduct(formData: FormData) {
  const session = await auth()
  if (!session?.user) throw new Error('Unauthorized')

  const id = crypto.randomUUID()

  await db.insert(products).values({
    id,
    sku:          (formData.get('sku')         as string).toUpperCase().trim(),
    name:          formData.get('name')         as string,
    description:   formData.get('description')  as string | null,
    category:      formData.get('category')     as string,
    price:         parseFloat(formData.get('price')       as string),
    unit:          formData.get('unit')         as string,
    minOrderQty:   parseInt(formData.get('minOrderQty')  as string, 10),
    stockQty:      parseInt(formData.get('stockQty')     as string, 10),
    images:        '[]',
    certifications: parseCerts(formData.get('certifications') as string | null),
    status:        (formData.get('status') ?? 'active') as 'active' | 'inactive' | 'draft',
    createdBy:     session.user.id,
    createdAt:     new Date(),
  })

  revalidatePath('/products')
  redirect(`/products/${id}`)
}

// ─── Update ───────────────────────────────────────────────────────────────────
export async function updateProduct(id: string, formData: FormData) {
  const session = await auth()
  if (!session?.user) throw new Error('Unauthorized')

  await db
    .update(products)
    .set({
      sku:           (formData.get('sku')        as string).toUpperCase().trim(),
      name:           formData.get('name')        as string,
      description:    formData.get('description') as string | null,
      category:       formData.get('category')    as string,
      price:          parseFloat(formData.get('price')       as string),
      unit:           formData.get('unit')        as string,
      minOrderQty:    parseInt(formData.get('minOrderQty')  as string, 10),
      stockQty:       parseInt(formData.get('stockQty')     as string, 10),
      certifications: parseCerts(formData.get('certifications') as string | null),
      status:         (formData.get('status') ?? 'active') as 'active' | 'inactive' | 'draft',
    })
    .where(eq(products.id, id))

  revalidatePath('/products')
  revalidatePath(`/products/${id}`)
  redirect(`/products/${id}`)
}

// ─── Delete ───────────────────────────────────────────────────────────────────
export async function deleteProduct(id: string) {
  const session = await auth()
  if (!session?.user) throw new Error('Unauthorized')

  await db.delete(products).where(eq(products.id, id))
  revalidatePath('/products')
  redirect('/products')
}

// ─── Toggle status ────────────────────────────────────────────────────────────
export async function toggleProductStatus(id: string, currentStatus: string) {
  const session = await auth()
  if (!session?.user) throw new Error('Unauthorized')

  const next = currentStatus === 'active' ? 'inactive' : 'active'
  await db.update(products).set({ status: next as 'active' | 'inactive' }).where(eq(products.id, id))
  revalidatePath('/products')
  revalidatePath(`/products/${id}`)
}
