'use server'

import { db } from '@/db'
import { quotations, quotationResponses, orders, payments } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { getQuotationDetail } from '@/db/queries'

// ─── JSON helpers ──────────────────────────────────────────────────────────────
export interface QuotationItem {
  productId: string
  productName: string
  qty: number
  unit: string
}

export interface ResponseItem {
  productId: string
  productName: string
  qty: number
  unitPrice: number
  total: number
}

// ─── Create Quotation (RFQ) ───────────────────────────────────────────────────
export async function createQuotation(formData: FormData) {
  const session = await auth()
  if (!session?.user) throw new Error('Unauthorized')

  const id = crypto.randomUUID()
  const year = new Date().getFullYear()
  const seq  = Date.now().toString().slice(-5)
  const rfqNumber = `RFQ-${year}-${seq}`

  const buyerId      = (formData.get('buyerId')   as string | null) || null
  const notes        = (formData.get('notes')      as string | null) || null
  const validUntilRaw = formData.get('validUntil') as string | null
  const validUntil   = validUntilRaw ? new Date(validUntilRaw) : null
  const itemsRaw     = formData.get('items')       as string | null

  await db.insert(quotations).values({
    id,
    rfqNumber,
    buyerId,
    status:   'pending',
    items:    itemsRaw     || '[]',
    notes,
    validUntil,
    createdAt: new Date(),
  })

  revalidatePath('/quotations')
  redirect(`/quotations/${id}`)
}

// ─── Respond to Quotation ─────────────────────────────────────────────────────
export async function respondToQuotation(quotationId: string, formData: FormData) {
  const session = await auth()
  if (!session?.user) throw new Error('Unauthorized')

  const responseItemsRaw = formData.get('responseItems') as string
  const responseItems: ResponseItem[] = JSON.parse(responseItemsRaw)
  const totalAmount = responseItems.reduce((s, i) => s + i.total, 0)
  const notes = (formData.get('notes') as string | null) || null

  const id = crypto.randomUUID()

  await db.insert(quotationResponses).values({
    id,
    quotationId,
    sellerId:    session.user.id,
    items:       responseItemsRaw,
    totalAmount,
    notes,
    createdAt:   new Date(),
  })

  await db
    .update(quotations)
    .set({ status: 'responded' })
    .where(eq(quotations.id, quotationId))

  revalidatePath('/quotations')
  revalidatePath(`/quotations/${quotationId}`)
  redirect(`/quotations/${quotationId}`)
}

// ─── Update Quotation Status ──────────────────────────────────────────────────
export async function updateQuotationStatus(
  quotationId: string,
  status: 'accepted' | 'rejected' | 'expired' | 'pending',
) {
  const session = await auth()
  if (!session?.user) throw new Error('Unauthorized')

  await db
    .update(quotations)
    .set({ status })
    .where(eq(quotations.id, quotationId))

  revalidatePath('/quotations')
  revalidatePath(`/quotations/${quotationId}`)
}

// ─── Convert Quotation → Order ────────────────────────────────────────────────
export async function convertToOrder(quotationId: string) {
  const session = await auth()
  if (!session?.user) throw new Error('Unauthorized')

  const quotation = await getQuotationDetail(quotationId)
  if (!quotation) throw new Error('Quotation not found')
  if (!quotation.responses.length) throw new Error('No response to convert')

  const response      = quotation.responses[0]
  const responseItems: ResponseItem[] = JSON.parse(response.items)

  const subtotal = Math.round(responseItems.reduce((s, i) => s + i.total, 0) * 100) / 100
  const tax      = Math.round(subtotal * 0.18 * 100) / 100
  const total    = Math.round((subtotal + tax) * 100) / 100

  const year        = new Date().getFullYear()
  const suffix      = Date.now().toString().slice(-4)
  const orderId     = crypto.randomUUID()
  const orderNumber = `ORD-${year}-${suffix}`
  const paymentId   = crypto.randomUUID()
  const invoiceNum  = `INV-${year}-${suffix}`

  const orderItems = responseItems.map((i) => ({
    productId: i.productId,
    name:      i.productName,
    qty:       i.qty,
    unitPrice: i.unitPrice,
    total:     i.total,
  }))

  await db.insert(orders).values({
    id:            orderId,
    orderNumber,
    buyerId:       quotation.buyerId,
    sellerId:      session.user.id,
    quotationId,
    items:         JSON.stringify(orderItems),
    subtotal,
    tax,
    total,
    status:        'confirmed',
    paymentStatus: 'pending',
    shippingAddress: null,
    notes:         `Created from ${quotation.rfqNumber}`,
    createdAt:     new Date(),
    updatedAt:     new Date(),
  })

  await db.insert(payments).values({
    id:            paymentId,
    invoiceNumber: invoiceNum,
    orderId,
    amount:        total,
    currency:      'INR',
    method:        null,
    status:        'pending',
    dueDate:       new Date(Date.now() + 30 * 86_400_000), // net-30
    paidAt:        null,
    notes:         `Auto-generated from ${quotation.rfqNumber}`,
    createdAt:     new Date(),
  })

  await db
    .update(quotations)
    .set({ status: 'accepted' })
    .where(eq(quotations.id, quotationId))

  revalidatePath('/quotations')
  revalidatePath(`/quotations/${quotationId}`)
  revalidatePath('/orders')
  redirect(`/orders/${orderId}`)
}
