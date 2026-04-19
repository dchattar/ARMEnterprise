'use server'

import { submitGuestRFQ, getProductById, getSettings } from '@/db/queries'
import { sendAdminRFQNotification } from '@/lib/mail'
import { revalidatePath } from 'next/cache'

import { auth } from '@/auth'

export async function submitRFQAction(formData: FormData) {
  const session = await auth()
  const user = session?.user as any
  
  const name = (user?.name || formData.get('name')) as string
  const email = (user?.email || formData.get('email')) as string
  const company = (user?.company || formData.get('company')) as string
  const productId = (formData.get('productId') || '') as string
  const quantity = parseInt(formData.get('quantity') as string)
  const notes = formData.get('notes') as string

  const missing = []
  if (!productId) missing.push('Product')
  if (!quantity || quantity < 1) missing.push('Quantity')
  if (!name) missing.push('Contact Name')
  if (!email) missing.push('Email Address')

  if (missing.length > 0) {
    return { error: `Required fields missing: ${missing.join(', ')}` }
  }

  try {
    // 1. Get product info + global settings
    const [product, settings] = await Promise.all([
      getProductById(productId),
      getSettings()
    ])
    if (!product) throw new Error('Product not found')

    const sellerEmail = settings['seller_quotation_email']

    // 2. Persist to DB
    await submitGuestRFQ({
      name,
      email,
      company,
      productId,
      quantity,
      notes,
    })

    // 3. Send notification with dynamic recipient
    await sendAdminRFQNotification({
      rfqNumber: `RFQ-${Date.now()}`,
      productName: product.name,
      quantity,
      customerName: name,
      customerEmail: email,
      customerCompany: company,
      notes,
    }, sellerEmail)

    // 4. Update the dashboard views
    revalidatePath('/quotations')

    return { success: true }
  } catch (error: any) {
    console.error('RFQ Submission Error:', error)
    return { error: 'Failed to submit quote request. Please try again later.' }
  }
}
