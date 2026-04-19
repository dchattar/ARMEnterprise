/**
 * Seed script — run with: npx tsx db/seed.ts
 * Creates all tables via drizzle-kit push first, then inserts sample data.
 */
import { db } from './index'
import {
  users, products, quotations, quotationResponses,
  orders, payments, conversations, messages,
} from './schema'
import bcrypt from 'bcryptjs'

function uid(): string {
  return crypto.randomUUID()
}

async function main() {
  console.log('🌱 Seeding ARM Enterprise database...\n')

  // ── Users ──────────────────────────────────────────────────────────────────
  const adminId    = uid()
  const buyerId1   = uid()
  const buyerId2   = uid()
  const sellerId   = uid()

  const adminHash  = await bcrypt.hash('Admin@123', 10)
  const buyerHash  = await bcrypt.hash('Buyer@123', 10)
  const sellerHash = await bcrypt.hash('Seller@123', 10)

  await db.delete(messages)
  await db.delete(conversations)
  await db.delete(payments)
  await db.delete(orders)
  await db.delete(quotationResponses)
  await db.delete(quotations)
  await db.delete(products)
  await db.delete(users)

  await db.insert(users).values([
    {
      id: adminId,
      name: 'Rajesh Kumar',
      email: 'admin@armenterp.com',
      passwordHash: adminHash,
      role: 'admin',
      company: 'ARM Enterprise',
      phone: '+91 9876543210',
      createdAt: new Date('2025-11-01'),
    },
    {
      id: buyerId1,
      name: 'Priya Sharma',
      email: 'priya@constructsafe.in',
      passwordHash: buyerHash,
      role: 'buyer',
      company: 'ConstructSafe Solutions',
      phone: '+91 9812345678',
      createdAt: new Date('2025-12-15'),
    },
    {
      id: buyerId2,
      name: 'Anil Mehta',
      email: 'anil@securesite.co',
      passwordHash: buyerHash,
      role: 'buyer',
      company: 'SecureSite Co.',
      phone: '+91 9988776655',
      createdAt: new Date('2026-01-10'),
    },
    {
      id: sellerId,
      name: 'Kavitha Nair',
      email: 'kavitha@safegear.com',
      passwordHash: sellerHash,
      role: 'seller',
      company: 'SafeGear Distributors',
      phone: '+91 9901234567',
      createdAt: new Date('2026-01-05'),
    },
  ])
  console.log('✅ Users seeded')

  // ── Products ───────────────────────────────────────────────────────────────
  const prod1 = uid(), prod2 = uid(), prod3 = uid(), prod4 = uid()
  const prod5 = uid(), prod6 = uid(), prod7 = uid(), prod8 = uid()

  await db.insert(products).values([
    {
      id: prod1,
      sku: 'PPE-HH-001',
      name: '3M H-700 Hard Hat',
      description: 'High-density polyethylene safety helmet with 6-point ratchet suspension. Exceeds ANSI/ISEA Z89.1-2014 Type I Class E standards.',
      category: 'Personal Protective Equipment',
      price: 450,
      unit: 'piece',
      minOrderQty: 10,
      stockQty: 350,
      images: JSON.stringify([]),
      certifications: JSON.stringify(['ISI Mark', 'ANSI Z89.1', 'EN 397']),
      status: 'active',
      createdBy: adminId,
      createdAt: new Date('2026-01-15'),
    },
    {
      id: prod2,
      sku: 'PPE-SG-002',
      name: 'Industrial Safety Goggles Pro',
      description: 'Anti-fog, anti-scratch polycarbonate lens. Indirect ventilation. UV protection 99.9%. Fits over prescription glasses.',
      category: 'Personal Protective Equipment',
      price: 180,
      unit: 'piece',
      minOrderQty: 20,
      stockQty: 500,
      images: JSON.stringify([]),
      certifications: JSON.stringify(['EN 166', 'ANSI Z87.1']),
      status: 'active',
      createdBy: adminId,
      createdAt: new Date('2026-01-20'),
    },
    {
      id: prod3,
      sku: 'CHP-GL-003',
      name: 'NitroTough Chemical Gloves',
      description: '0.4mm nitrile gloves for chemical resistance. Tested against 30+ chemicals. Powder-free, latex-free.',
      category: 'Chemical & Hazmat Protection',
      price: 280,
      unit: 'pair',
      minOrderQty: 50,
      stockQty: 1200,
      images: JSON.stringify([]),
      certifications: JSON.stringify(['EN 374', 'EN 388']),
      status: 'active',
      createdBy: adminId,
      createdAt: new Date('2026-02-01'),
    },
    {
      id: prod4,
      sku: 'FFS-EX-004',
      name: 'CO₂ Fire Extinguisher 5kg',
      description: 'Stored-pressure CO₂ extinguisher for Class B & C fires. Aluminium body, stainless steel valve. 5-year warranty.',
      category: 'Fire Safety & Suppression',
      price: 2200,
      unit: 'piece',
      minOrderQty: 2,
      stockQty: 80,
      images: JSON.stringify([]),
      certifications: JSON.stringify(['BIS IS 2878', 'CE Marked']),
      status: 'active',
      createdBy: adminId,
      createdAt: new Date('2026-02-10'),
    },
    {
      id: prod5,
      sku: 'FPP-HS-005',
      name: 'Full Body Safety Harness',
      description: 'Polyester webbing full-body harness. Front & dorsal D-rings. 140kg capacity. Integrated shock absorber lanyard.',
      category: 'Fall Protection',
      price: 3500,
      unit: 'piece',
      minOrderQty: 5,
      stockQty: 120,
      images: JSON.stringify([]),
      certifications: JSON.stringify(['EN 361', 'IS 3521', 'ANSI Z359']),
      status: 'active',
      createdBy: adminId,
      createdAt: new Date('2026-02-15'),
    },
    {
      id: prod6,
      sku: 'PPE-SB-006',
      name: 'Steel-Toe Safety Boots',
      description: 'Leather upper with steel toe cap and puncture-resistant midsole. Oil & slip resistant rubber outsole.',
      category: 'Personal Protective Equipment',
      price: 1800,
      unit: 'pair',
      minOrderQty: 6,
      stockQty: 200,
      images: JSON.stringify([]),
      certifications: JSON.stringify(['EN ISO 20345 S3', 'IS 15298']),
      status: 'active',
      createdBy: adminId,
      createdAt: new Date('2026-03-01'),
    },
    {
      id: prod7,
      sku: 'GSD-MG-007',
      name: 'MultiGuard 4-in-1 Gas Detector',
      description: 'Simultaneous detection of O₂, H₂S, CO, and combustible gases. Audio/visual/vibration alarms. IP67 rated.',
      category: 'Gas Safety Devices',
      price: 8500,
      unit: 'piece',
      minOrderQty: 1,
      stockQty: 45,
      images: JSON.stringify([]),
      certifications: JSON.stringify(['ATEX', 'IECEx', 'UL Listed']),
      status: 'active',
      createdBy: adminId,
      createdAt: new Date('2026-03-10'),
    },
    {
      id: prod8,
      sku: 'RPP-RM-008',
      name: 'Half-Face Respirator N95',
      description: 'Dual-cartridge half-face respirator. Replaceable filters for dust, mist, and organic vapors. Adjustable headband.',
      category: 'Respiratory Protection',
      price: 450,
      unit: 'piece',
      minOrderQty: 10,
      stockQty: 600,
      images: JSON.stringify([]),
      certifications: JSON.stringify(['NIOSH N95', 'EN 140', 'IS 9473']),
      status: 'active',
      createdBy: adminId,
      createdAt: new Date('2026-03-20'),
    },
  ])
  console.log('✅ Products seeded')

  // ── Quotations ─────────────────────────────────────────────────────────────
  const rfq1 = uid(), rfq2 = uid(), rfq3 = uid()

  await db.insert(quotations).values([
    {
      id: rfq1,
      rfqNumber: 'RFQ-2026-001',
      buyerId: buyerId1,
      status: 'pending',
      items: JSON.stringify([
        { productId: prod1, productName: '3M H-700 Hard Hat', qty: 50, unit: 'piece' },
        { productId: prod2, productName: 'Industrial Safety Goggles Pro', qty: 50, unit: 'piece' },
      ]),
      notes: 'Required for new construction site. Need delivery within 10 days.',
      validUntil: new Date('2026-05-01'),
      createdAt: new Date('2026-04-10'),
    },
    {
      id: rfq2,
      rfqNumber: 'RFQ-2026-002',
      buyerId: buyerId2,
      status: 'responded',
      items: JSON.stringify([
        { productId: prod5, productName: 'Full Body Safety Harness', qty: 10, unit: 'piece' },
      ]),
      notes: 'For offshore platform work. ANSI Z359 compliance mandatory.',
      validUntil: new Date('2026-04-30'),
      createdAt: new Date('2026-04-07'),
    },
    {
      id: rfq3,
      rfqNumber: 'RFQ-2026-003',
      buyerId: buyerId1,
      status: 'accepted',
      items: JSON.stringify([
        { productId: prod8, productName: 'Half-Face Respirator N95', qty: 100, unit: 'piece' },
      ]),
      notes: 'Urgent — needed for factory floor workers. EN 140 certified.',
      validUntil: new Date('2026-04-25'),
      createdAt: new Date('2026-04-02'),
    },
  ])

  await db.insert(quotationResponses).values([
    {
      id: uid(),
      quotationId: rfq2,
      sellerId: adminId,
      items: JSON.stringify([
        { productId: prod5, productName: 'Full Body Safety Harness', qty: 10, unitPrice: 3200, total: 32000 },
      ]),
      totalAmount: 32000,
      notes: 'Bulk discount applied (₹300/piece). Delivery in 7 working days.',
      createdAt: new Date('2026-04-09'),
    },
    {
      id: uid(),
      quotationId: rfq3,
      sellerId: adminId,
      items: JSON.stringify([
        { productId: prod8, productName: 'Half-Face Respirator N95', qty: 100, unitPrice: 420, total: 42000 },
      ]),
      totalAmount: 42000,
      notes: 'Volume pricing: ₹420/piece for 100+ qty. IN stock, immediate dispatch.',
      createdAt: new Date('2026-04-04'),
    },
  ])
  console.log('✅ Quotations seeded')

  // ── Orders ─────────────────────────────────────────────────────────────────
  const ord1 = uid(), ord2 = uid(), ord3 = uid(), ord4 = uid(), ord5 = uid()
  const now = new Date()
  const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000)

  await db.insert(orders).values([
    {
      id: ord1,
      orderNumber: 'ORD-2026-001',
      buyerId: buyerId1,
      sellerId: adminId,
      items: JSON.stringify([
        { productId: prod1, name: '3M H-700 Hard Hat', qty: 10, unitPrice: 450, total: 4500 },
        { productId: prod2, name: 'Industrial Safety Goggles Pro', qty: 5, unitPrice: 180, total: 900 },
      ]),
      subtotal: 5400,
      tax: 972,
      total: 6372,
      status: 'delivered',
      paymentStatus: 'paid',
      shippingAddress: JSON.stringify({ line1: '45 Industrial Area, Phase 2', city: 'Pune', state: 'Maharashtra', pin: '411057' }),
      notes: null,
      createdAt: daysAgo(30),
      updatedAt: daysAgo(22),
    },
    {
      id: ord2,
      orderNumber: 'ORD-2026-002',
      buyerId: buyerId2,
      sellerId: adminId,
      quotationId: rfq2,
      items: JSON.stringify([
        { productId: prod5, name: 'Full Body Safety Harness', qty: 5, unitPrice: 3200, total: 16000 },
      ]),
      subtotal: 16000,
      tax: 2880,
      total: 18880,
      status: 'processing',
      paymentStatus: 'pending',
      shippingAddress: JSON.stringify({ line1: 'Plot 12, MIDC Estate', city: 'Navi Mumbai', state: 'Maharashtra', pin: '400706' }),
      notes: 'Handle with care — fragile packaging',
      createdAt: daysAgo(12),
      updatedAt: daysAgo(8),
    },
    {
      id: ord3,
      orderNumber: 'ORD-2026-003',
      buyerId: buyerId1,
      sellerId: adminId,
      items: JSON.stringify([
        { productId: prod4, name: 'CO₂ Fire Extinguisher 5kg', qty: 3, unitPrice: 2200, total: 6600 },
      ]),
      subtotal: 6600,
      tax: 1188,
      total: 7788,
      status: 'confirmed',
      paymentStatus: 'partial',
      shippingAddress: JSON.stringify({ line1: '12 Safety Park, Sector 5', city: 'Thane', state: 'Maharashtra', pin: '400601' }),
      notes: null,
      createdAt: daysAgo(7),
      updatedAt: daysAgo(5),
    },
    {
      id: ord4,
      orderNumber: 'ORD-2026-004',
      buyerId: buyerId2,
      sellerId: adminId,
      items: JSON.stringify([
        { productId: prod3, name: 'NitroTough Chemical Gloves', qty: 100, unitPrice: 280, total: 28000 },
      ]),
      subtotal: 28000,
      tax: 5040,
      total: 33040,
      status: 'shipped',
      paymentStatus: 'paid',
      shippingAddress: JSON.stringify({ line1: 'Unit 7, Chemical Zone', city: 'Vapi', state: 'Gujarat', pin: '396195' }),
      notes: null,
      createdAt: daysAgo(20),
      updatedAt: daysAgo(3),
    },
    {
      id: ord5,
      orderNumber: 'ORD-2026-005',
      buyerId: buyerId1,
      sellerId: adminId,
      items: JSON.stringify([
        { productId: prod7, name: 'MultiGuard 4-in-1 Gas Detector', qty: 2, unitPrice: 8500, total: 17000 },
      ]),
      subtotal: 17000,
      tax: 3060,
      total: 20060,
      status: 'draft',
      paymentStatus: 'pending',
      shippingAddress: null,
      notes: 'Pending payment confirmation',
      createdAt: daysAgo(2),
      updatedAt: daysAgo(1),
    },
  ])
  console.log('✅ Orders seeded')

  // ── Payments ───────────────────────────────────────────────────────────────
  await db.insert(payments).values([
    {
      id: uid(),
      invoiceNumber: 'INV-2026-001',
      orderId: ord1,
      amount: 6372,
      currency: 'INR',
      method: 'bank_transfer',
      status: 'paid',
      dueDate: daysAgo(20),
      paidAt: daysAgo(21),
      notes: 'NEFT transfer. UTR: HDFC2026031200123',
      createdAt: daysAgo(30),
    },
    {
      id: uid(),
      invoiceNumber: 'INV-2026-002',
      orderId: ord2,
      amount: 18880,
      currency: 'INR',
      method: 'bank_transfer',
      status: 'pending',
      dueDate: new Date(Date.now() + 5 * 86_400_000),
      paidAt: null,
      notes: null,
      createdAt: daysAgo(12),
    },
    {
      id: uid(),
      invoiceNumber: 'INV-2026-003',
      orderId: ord3,
      amount: 7788,
      currency: 'INR',
      method: 'upi',
      status: 'pending',
      dueDate: new Date(Date.now() + 10 * 86_400_000),
      paidAt: null,
      notes: 'Partial payment of ₹3,000 received via UPI',
      createdAt: daysAgo(7),
    },
    {
      id: uid(),
      invoiceNumber: 'INV-2026-004',
      orderId: ord4,
      amount: 33040,
      currency: 'INR',
      method: 'cheque',
      status: 'paid',
      dueDate: daysAgo(5),
      paidAt: daysAgo(4),
      notes: 'Cheque No. 004521 — HDFC Bank Vapi Branch',
      createdAt: daysAgo(20),
    },
    {
      id: uid(),
      invoiceNumber: 'INV-2026-005',
      orderId: ord5,
      amount: 20060,
      currency: 'INR',
      method: null,
      status: 'pending',
      dueDate: new Date(Date.now() + 15 * 86_400_000),
      paidAt: null,
      notes: null,
      createdAt: daysAgo(2),
    },
  ])
  console.log('✅ Payments seeded')

  // ── Conversations & Messages ────────────────────────────────────────────────
  const conv1 = uid(), conv2 = uid()

  await db.insert(conversations).values([
    {
      id: conv1,
      participants: JSON.stringify([buyerId1, adminId]),
      subject: 'Re: ORD-2026-003 — Delivery Timeline',
      lastMessageAt: daysAgo(1),
      relatedOrderId: ord3,
      createdAt: daysAgo(6),
    },
    {
      id: conv2,
      participants: JSON.stringify([buyerId2, adminId]),
      subject: 'RFQ-2026-002 — Bulk Pricing Query',
      lastMessageAt: daysAgo(2),
      relatedQuotationId: rfq2,
      createdAt: daysAgo(8),
    },
  ])

  await db.insert(messages).values([
    {
      id: uid(),
      conversationId: conv1,
      senderId: buyerId1,
      content: 'Hi, can you confirm the delivery date for order ORD-2026-003? We need the extinguishers before the 25th for our safety audit.',
      attachments: JSON.stringify([]),
      createdAt: daysAgo(6),
    },
    {
      id: uid(),
      conversationId: conv1,
      senderId: adminId,
      content: 'Hello Priya, your order is confirmed. The CO₂ extinguishers will be dispatched by the 22nd — well before your audit. You\'ll receive a tracking number via SMS.',
      attachments: JSON.stringify([]),
      createdAt: daysAgo(5),
    },
    {
      id: uid(),
      conversationId: conv1,
      senderId: buyerId1,
      content: 'Thank you for the quick response! Can you also include the product certificates in the package?',
      attachments: JSON.stringify([]),
      createdAt: daysAgo(1),
    },
    {
      id: uid(),
      conversationId: conv2,
      senderId: buyerId2,
      content: 'Interested in ordering 20 safety harnesses. What would be the pricing for bulk order above 15 units?',
      attachments: JSON.stringify([]),
      createdAt: daysAgo(8),
    },
    {
      id: uid(),
      conversationId: conv2,
      senderId: adminId,
      content: 'For 20 units, we can offer ₹3,000/piece (vs standard ₹3,500), saving you ₹10,000 total. Delivery 7-10 working days.',
      attachments: JSON.stringify([]),
      createdAt: daysAgo(7),
    },
    {
      id: uid(),
      conversationId: conv2,
      senderId: buyerId2,
      content: 'That sounds good. Can you raise a formal quotation for 20 units?',
      attachments: JSON.stringify([]),
      createdAt: daysAgo(2),
    },
  ])
  console.log('✅ Conversations & messages seeded')

  console.log('\n🎉 Database seeded successfully!')
  console.log('\nTest credentials:')
  console.log('  Admin  → admin@armenterp.com  / Admin@123')
  console.log('  Buyer  → priya@constructsafe.in / Buyer@123')
  console.log('  Seller → kavitha@safegear.com  / Seller@123')

  process.exit(0)
}

main().catch((err) => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})
