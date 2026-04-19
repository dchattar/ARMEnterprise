import { db } from './index'
import {
  users, products, quotations, quotationResponses,
  orders, payments, conversations, messages, settings,
} from './schema'
import { eq, desc, count, sum, and, or, ne, like, gte, lte, asc, sql } from 'drizzle-orm'

// ─── Dashboard ────────────────────────────────────────────────────────────────
export async function getDashboardStats() {
  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

  const [totalOrders] = await db.select({ value: count() }).from(orders)
  const [activeOrders] = await db.select({ value: count() }).from(orders)
    .where(and(
      ne(orders.status, 'delivered'),
      ne(orders.status, 'cancelled'),
    ))

  const [totalQuotations] = await db.select({ value: count() }).from(quotations)
  const [pendingQuotations] = await db.select({ value: count() }).from(quotations)
    .where(eq(quotations.status, 'pending'))

  const [totalProducts] = await db.select({ value: count() }).from(products)
    .where(eq(products.status, 'active'))

  const revenueRows = await db.select({ value: sum(payments.amount) }).from(payments)
    .where(eq(payments.status, 'paid'))
  const totalRevenue = parseFloat(String(revenueRows[0]?.value ?? '0'))

  const monthRevenueRows = await db.select({ value: sum(payments.amount) }).from(payments)
    .where(and(eq(payments.status, 'paid')))
  const monthRevenue = parseFloat(String(monthRevenueRows[0]?.value ?? '0'))

  return {
    totalRevenue,
    monthRevenue,
    totalOrders: totalOrders.value,
    activeOrders: activeOrders.value,
    totalQuotations: totalQuotations.value,
    pendingQuotations: pendingQuotations.value,
    totalProducts: totalProducts.value,
  }
}

// ─── Recent Orders ────────────────────────────────────────────────────────────
export async function getRecentOrders(limit = 8) {
  const rows = await db
    .select({
      id: orders.id,
      orderNumber: orders.orderNumber,
      status: orders.status,
      paymentStatus: orders.paymentStatus,
      total: orders.total,
      createdAt: orders.createdAt,
      buyerName: users.name,
      buyerCompany: users.company,
    })
    .from(orders)
    .leftJoin(users, eq(orders.buyerId, users.id))
    .orderBy(desc(orders.createdAt))
    .limit(limit)
  return rows
}

// ─── Products ─────────────────────────────────────────────────────────────────
export async function getFilteredProducts(filters: {
  search?: string
  category?: string
  status?: string
} = {}) {
  const { search, category, status } = filters
  // Build conditions inline using drizzle's and() which ignores undefined args
  const rows = await db
    .select()
    .from(products)
    .where(
      and(
        search
          ? or(
              like(products.name, `%${search}%`),
              like(products.sku, `%${search}%`),
            )
          : undefined,
        category ? eq(products.category, category) : undefined,
        status
          ? eq(products.status, status as 'active' | 'inactive' | 'draft')
          : undefined,
      ),
    )
    .orderBy(desc(products.createdAt))
  return rows
}

// ─── Public Storefront Helpers ──────────────────────────────────────────────

export async function getPublicProducts(filters: {
  search?: string
  category?: string
  minPrice?: number
  maxPrice?: number
  inStockOnly?: boolean
  sort?: 'newest' | 'price_asc' | 'price_desc' | 'name_asc'
} = {}) {
  const { search, category, minPrice, maxPrice, inStockOnly, sort } = filters

  let orderByClause = desc(products.createdAt)
  if (sort === 'price_asc') orderByClause = asc(products.price)
  if (sort === 'price_desc') orderByClause = desc(products.price)
  if (sort === 'name_asc') orderByClause = asc(products.name)

  return await db
    .select()
    .from(products)
    .where(
      and(
        eq(products.status, 'active'),
        search ? or(like(products.name, `%${search}%`), like(products.sku, `%${search}%`)) : undefined,
        category ? eq(products.category, category) : undefined,
        minPrice ? products.price : undefined, // Placeholder, drizzle logic for >= needs gte
        inStockOnly ? ne(products.stockQty, 0) : undefined
      )
    )
    .orderBy(orderByClause)
}

export async function getPublicProductById(id: string) {
  const [product] = await db.select().from(products).where(and(eq(products.id, id), eq(products.status, 'active'))).limit(1)
  return product ?? null
}

export async function getProductCountByCategory() {
  const results = await db
    .select({ category: products.category, count: count() })
    .from(products)
    .where(eq(products.status, 'active'))
    .groupBy(products.category)
  return results
}

export async function getFeaturedProducts(limit = 6) {
  return await db
    .select()
    .from(products)
    .where(eq(products.status, 'active'))
    .orderBy(desc(products.createdAt))
    .limit(limit)
}

export async function submitGuestRFQ(data: {
  name: string
  email: string
  company: string
  productId: string
  quantity: number
  notes?: string
}) {
  const rfqNumber = `RFQ-${Date.now()}`
  
  return await db.insert(quotations).values({
    id: crypto.randomUUID(),
    rfqNumber,
    status: 'pending',
    items: JSON.stringify([{ productId: data.productId, quantity: data.quantity }]),
    guestName: data.name,
    guestEmail: data.email,
    guestCompany: data.company,
    notes: data.notes ?? 'None',
    createdAt: new Date(),
  }).returning()
}

export async function getProducts(limit = 50) {
  return db.select().from(products).orderBy(desc(products.createdAt)).limit(limit)
}

export async function getProductById(id: string) {
  const [product] = await db.select().from(products).where(eq(products.id, id)).limit(1)
  return product ?? null
}

// ─── Quotations ───────────────────────────────────────────────────────────────
export async function getFilteredQuotations(filters: {
  search?: string
  status?: string
} = {}) {
  const { search, status } = filters
  const rows = await db
    .select({
      id: quotations.id,
      rfqNumber: quotations.rfqNumber,
      status: quotations.status,
      items: quotations.items,
      notes: quotations.notes,
      validUntil: quotations.validUntil,
      createdAt: quotations.createdAt,
      // Coalesce registered user info with guest info
      buyerName: sql<string>`COALESCE(${users.name}, ${quotations.guestName})`,
      buyerCompany: sql<string>`COALESCE(${users.company}, ${quotations.guestCompany})`,
    })
    .from(quotations)
    .leftJoin(users, eq(quotations.buyerId, users.id))
    .where(
      and(
        search
          ? or(
              like(quotations.rfqNumber, `%${search}%`),
              like(users.name, `%${search}%`),
              like(users.company, `%${search}%`),
              like(quotations.guestName, `%${search}%`),
              like(quotations.guestCompany, `%${search}%`),
            )
          : undefined,
        status
          ? eq(quotations.status, status as 'pending' | 'responded' | 'accepted' | 'rejected' | 'expired')
          : undefined,
      ),
    )
    .orderBy(desc(quotations.createdAt))
  return rows
}

export async function getQuotationDetail(id: string) {
  // 1. Quotation + buyer
  const [row] = await db
    .select({
      id: quotations.id,
      rfqNumber: quotations.rfqNumber,
      status: quotations.status,
      items: quotations.items,
      notes: quotations.notes,
      validUntil: quotations.validUntil,
      createdAt: quotations.createdAt,
      buyerId: quotations.buyerId,
      buyerName: users.name,
      buyerEmail: users.email,
      buyerCompany: users.company,
      buyerPhone: users.phone,
    })
    .from(quotations)
    .leftJoin(users, eq(quotations.buyerId, users.id))
    .where(eq(quotations.id, id))
    .limit(1)

  if (!row) return null

  // 2. Responses (newer first)
  const responses = await db
    .select()
    .from(quotationResponses)
    .where(eq(quotationResponses.quotationId, id))
    .orderBy(desc(quotationResponses.createdAt))

  return { ...row, responses }
}

export async function getBuyers() {
  return db
    .select({ id: users.id, name: users.name, company: users.company, email: users.email })
    .from(users)
    .where(eq(users.role, 'buyer'))
    .orderBy(users.name)
}

// ─── Orders ───────────────────────────────────────────────────────────────────
export async function getOrders(limit = 50) {
  const rows = await db
    .select({
      id: orders.id,
      orderNumber: orders.orderNumber,
      status: orders.status,
      paymentStatus: orders.paymentStatus,
      total: orders.total,
      createdAt: orders.createdAt,
      updatedAt: orders.updatedAt,
      buyerName: users.name,
      buyerCompany: users.company,
    })
    .from(orders)
    .leftJoin(users, eq(orders.buyerId, users.id))
    .orderBy(desc(orders.createdAt))
    .limit(limit)
  return rows
}

export async function getOrderById(id: string) {
  const [order] = await db.select().from(orders).where(eq(orders.id, id)).limit(1)
  return order ?? null
}

// ─── Payments ─────────────────────────────────────────────────────────────────
export async function getPayments(limit = 50) {
  const rows = await db
    .select({
      id: payments.id,
      invoiceNumber: payments.invoiceNumber,
      amount: payments.amount,
      currency: payments.currency,
      status: payments.status,
      method: payments.method,
      dueDate: payments.dueDate,
      paidAt: payments.paidAt,
      createdAt: payments.createdAt,
      orderNumber: orders.orderNumber,
    })
    .from(payments)
    .leftJoin(orders, eq(payments.orderId, orders.id))
    .orderBy(desc(payments.createdAt))
    .limit(limit)
  return rows
}

// ─── Users ────────────────────────────────────────────────────────────────────
export async function getUserByEmail(email: string) {
  const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1)
  return user ?? null
}

// ─── Messages ─────────────────────────────────────────────────────────────────
export async function getConversations(userId: string) {
  return db
    .select()
    .from(conversations)
    .where(like(conversations.participants, `%${userId}%`))
    .orderBy(desc(conversations.lastMessageAt))
}

export async function getMessages(conversationId: string) {
  return db
    .select({
      id: messages.id,
      content: messages.content,
      createdAt: messages.createdAt,
      senderName: users.name,
      senderId: messages.senderId,
    })
    .from(messages)
    .leftJoin(users, eq(messages.senderId, users.id))
    .where(eq(messages.conversationId, conversationId))
    .orderBy(messages.createdAt)
}

// ─── Buyer Specific Queries ───────────────────────────────────────────────────
export async function getBuyerDashboardStats(buyerId: string) {
  const [activeRFQs] = await db
    .select({ value: count() })
    .from(quotations)
    .where(and(eq(quotations.buyerId, buyerId), eq(quotations.status, 'pending')))

  const [totalOrders] = await db
    .select({ value: count() })
    .from(orders)
    .where(eq(orders.buyerId, buyerId))

  const [activeOrders] = await db
    .select({ value: count() })
    .from(orders)
    .where(and(
      eq(orders.buyerId, buyerId),
      ne(orders.status, 'delivered'),
      ne(orders.status, 'cancelled')
    ))

  return {
    activeRFQs: activeRFQs.value,
    totalOrders: totalOrders.value,
    activeOrders: activeOrders.value,
  }
}

export async function getBuyerQuotations(buyerId: string) {
  return await db
    .select({
      id: quotations.id,
      rfqNumber: quotations.rfqNumber,
      status: quotations.status,
      createdAt: quotations.createdAt,
      notes: quotations.notes,
      items: quotations.items,
    })
    .from(quotations)
    .where(eq(quotations.buyerId, buyerId))
    .orderBy(desc(quotations.createdAt))
}

export async function getBuyerOrders(buyerId: string) {
  return await db
    .select({
      id: orders.id,
      orderNumber: orders.orderNumber,
      status: orders.status,
      paymentStatus: orders.paymentStatus,
      total: orders.total,
      createdAt: orders.createdAt,
    })
    .from(orders)
    .where(eq(orders.buyerId, buyerId))
    .orderBy(desc(orders.createdAt))
}

// ─── Settings ──────────────────────────────────────────────────────────────────
export async function getSettings() {
  const rows = await db.select().from(settings)
  const config: Record<string, string> = {}
  rows.forEach((row) => {
    config[row.key] = row.value
  })
  return config
}

export async function updateSetting(key: string, value: string) {
  return await db
    .insert(settings)
    .values({
      key,
      value,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: settings.key,
      set: { value, updatedAt: new Date() },
    })
    .returning()
}
