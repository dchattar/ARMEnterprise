import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core'

// ─── Users ────────────────────────────────────────────────────────────────────
export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role', { enum: ['admin', 'buyer', 'seller'] }).notNull().default('buyer'),
  company: text('company'),
  phone: text('phone'),
  avatarUrl: text('avatar_url'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// ─── Products ─────────────────────────────────────────────────────────────────
export const products = sqliteTable('products', {
  id: text('id').primaryKey(),
  sku: text('sku').notNull().unique(),
  name: text('name').notNull(),
  description: text('description'),
  category: text('category').notNull(),
  price: real('price').notNull(),
  unit: text('unit').notNull().default('piece'),
  minOrderQty: integer('min_order_qty').notNull().default(1),
  stockQty: integer('stock_qty').notNull().default(0),
  images: text('images').notNull().default('[]'),           // JSON string[]
  certifications: text('certifications').notNull().default('[]'), // JSON string[]
  status: text('status', { enum: ['active', 'inactive', 'draft'] }).notNull().default('active'),
  createdBy: text('created_by').references(() => users.id),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// ─── Quotations ───────────────────────────────────────────────────────────────
export const quotations = sqliteTable('quotations', {
  id: text('id').primaryKey(),
  rfqNumber: text('rfq_number').notNull().unique(),
  buyerId: text('buyer_id').references(() => users.id),
  status: text('status', {
    enum: ['pending', 'responded', 'accepted', 'rejected', 'expired'],
  }).notNull().default('pending'),
  items: text('items').notNull().default('[]'), // JSON QuotationItem[]
  notes: text('notes'),
  guestName: text('guest_name'),
  guestEmail: text('guest_email'),
  guestCompany: text('guest_company'),
  validUntil: integer('valid_until', { mode: 'timestamp' }),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

export const quotationResponses = sqliteTable('quotation_responses', {
  id: text('id').primaryKey(),
  quotationId: text('quotation_id').references(() => quotations.id),
  sellerId: text('seller_id').references(() => users.id),
  items: text('items').notNull().default('[]'), // JSON with quoted prices
  totalAmount: real('total_amount').notNull(),
  notes: text('notes'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// ─── Orders ───────────────────────────────────────────────────────────────────
export const orders = sqliteTable('orders', {
  id: text('id').primaryKey(),
  orderNumber: text('order_number').notNull().unique(),
  buyerId: text('buyer_id').references(() => users.id),
  sellerId: text('seller_id').references(() => users.id),
  quotationId: text('quotation_id').references(() => quotations.id),
  items: text('items').notNull().default('[]'), // JSON OrderItem[]
  subtotal: real('subtotal').notNull(),
  tax: real('tax').notNull().default(0),
  total: real('total').notNull(),
  status: text('status', {
    enum: ['draft', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'],
  }).notNull().default('draft'),
  paymentStatus: text('payment_status', {
    enum: ['pending', 'paid', 'overdue', 'partial'],
  }).notNull().default('pending'),
  shippingAddress: text('shipping_address'), // JSON
  notes: text('notes'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
})

// ─── Payments ─────────────────────────────────────────────────────────────────
export const payments = sqliteTable('payments', {
  id: text('id').primaryKey(),
  invoiceNumber: text('invoice_number').notNull().unique(),
  orderId: text('order_id').references(() => orders.id),
  amount: real('amount').notNull(),
  currency: text('currency').notNull().default('INR'),
  method: text('method', {
    enum: ['bank_transfer', 'cheque', 'upi', 'cash', 'online'],
  }),
  status: text('status', {
    enum: ['pending', 'paid', 'overdue', 'refunded'],
  }).notNull().default('pending'),
  dueDate: integer('due_date', { mode: 'timestamp' }),
  paidAt: integer('paid_at', { mode: 'timestamp' }),
  notes: text('notes'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// ─── Conversations & Messages ─────────────────────────────────────────────────
export const conversations = sqliteTable('conversations', {
  id: text('id').primaryKey(),
  participants: text('participants').notNull().default('[]'), // JSON string[] (user IDs)
  subject: text('subject'),
  lastMessageAt: integer('last_message_at', { mode: 'timestamp' }),
  relatedOrderId: text('related_order_id').references(() => orders.id),
  relatedQuotationId: text('related_quotation_id').references(() => quotations.id),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

export const messages = sqliteTable('messages', {
  id: text('id').primaryKey(),
  conversationId: text('conversation_id').references(() => conversations.id),
  senderId: text('sender_id').references(() => users.id),
  content: text('content').notNull(),
  attachments: text('attachments').notNull().default('[]'), // JSON
  readAt: integer('read_at', { mode: 'timestamp' }),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// ─── Settings ──────────────────────────────────────────────────────────────────
export const settings = sqliteTable('settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
})

// ─── Shared Types (re-exported for use in queries/seed) ───────────────────────
export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert
export type Product = typeof products.$inferSelect
export type NewProduct = typeof products.$inferInsert
export type Quotation = typeof quotations.$inferSelect
export type Order = typeof orders.$inferSelect
export type Payment = typeof payments.$inferSelect
export type Message = typeof messages.$inferSelect
export type Setting = typeof settings.$inferSelect
