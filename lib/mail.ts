/**
 * ARM Enterprise — Mailing Utility
 * Mocks the email sending process by logging to the console.
 * Structure is ready for integration with Resend, SendGrid, or SMTP.
 */

interface RFQNotificationData {
  rfqNumber: string
  productName: string
  quantity: number
  customerName: string
  customerEmail: string
  customerCompany: string
  notes?: string
}

export async function sendAdminRFQNotification(data: RFQNotificationData, recipientEmail?: string) {
  // CONFIG: Use the provided recipient email or fallback to the default company sales address
  const ADMIN_EMAIL = recipientEmail || 'sales@armenterprise.com'

  console.log('────────────────────────────────────────────────────────────────')
  console.log(`📧 EMAIL SENT TO: ${ADMIN_EMAIL}`)
  console.log(`📝 SUBJECT: New RFQ Received — ${data.rfqNumber}`)
  console.log('────────────────────────────────────────────────────────────────')
  console.log(`A new Request for Quotation has been submitted from the storefront.`)
  console.log(``)
  console.log(`📦 ITEM:     ${data.productName}`)
  console.log(`🔢 QUANTITY: ${data.quantity}`)
  console.log(``)
  console.log(`👤 CONTACT:  ${data.customerName}`)
  console.log(`🏢 COMPANY:  ${data.customerCompany}`)
  console.log(`📧 EMAIL:    ${data.customerEmail}`)
  console.log(``)
  console.log(`💬 NOTES:`)
  console.log(data.notes || 'No additional notes provided.')
  console.log(``)
  console.log(`🔗 VIEW IN DASHBOARD: http://localhost:3000/quotations`)
  console.log('────────────────────────────────────────────────────────────────')

  // Simulate network delay for real mailers
  return new Promise((resolve) => setTimeout(resolve, 800))
}
