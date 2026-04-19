import { auth } from '@/auth'
import { db } from '@/db'
import { messages, conversations, users } from '@/db/schema'
import { eq, and, or, desc } from 'drizzle-orm'
import { NextResponse } from 'next/server'

// GET /api/messages?conversationId=...
export async function GET(req: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const conversationId = searchParams.get('conversationId')
  const currentUserId = (session.user as any).id

  if (!conversationId) {
    // Return all conversations for the user
    const userConvos = await db
      .select()
      .from(conversations)
      .where(or(
        eq(conversations.relatedQuotationId, conversationId ?? ''), // logic below is for listing
        // For conversation listing, we'd ideally have a many-to-many or a JSON participants field
      ))
      // Simplified: filter by participants which is a JSON text field in our schema
      const allConvos = await db.select().from(conversations)
      const filtered = allConvos.filter(c => {
        const parts = JSON.parse(c.participants || '[]')
        return parts.includes(currentUserId)
      })

    return NextResponse.json(filtered)
  }

  // Verify participation
  const [conv] = await db.select().from(conversations).where(eq(conversations.id, conversationId)).limit(1)
  if (!conv) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  
  const participants = JSON.parse(conv.participants || '[]')
  if (!participants.includes(currentUserId)) {
     return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const msgs = await db
    .select({
      id: messages.id,
      content: messages.content,
      senderId: messages.senderId,
      senderName: users.name,
      createdAt: messages.createdAt,
    })
    .from(messages)
    .leftJoin(users, eq(messages.senderId, users.id))
    .where(eq(messages.conversationId, conversationId))
    .orderBy(messages.createdAt)

  return NextResponse.json(msgs)
}

// POST /api/messages
export async function POST(req: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { conversationId, content, relatedQuotationId, recipientId } = await req.json()
  const currentUserId = (session.user as any).id

  let targetConvoId = conversationId

  if (!targetConvoId) {
    if (!recipientId) return NextResponse.json({ error: 'Recipient required' }, { status: 400 })
    
    // Check if conversation already exists for this quotation/pair
    const [existing] = await db
      .select()
      .from(conversations)
      .where(
        relatedQuotationId 
          ? eq(conversations.relatedQuotationId, relatedQuotationId)
          : undefined
      )
      .limit(1)

    if (existing) {
      targetConvoId = existing.id
    } else {
      // Create new conversation
      targetConvoId = crypto.randomUUID()
      await db.insert(conversations).values({
        id: targetConvoId,
        participants: JSON.stringify([currentUserId, recipientId]),
        subject: relatedQuotationId ? `RFQ Negotiation` : 'General Inquiry',
        relatedQuotationId,
        createdAt: new Date(),
        lastMessageAt: new Date()
      })
    }
  }

  // Insert message
  const newMessage = {
    id: crypto.randomUUID(),
    conversationId: targetConvoId,
    senderId: currentUserId,
    content,
    createdAt: new Date(),
  }

  await db.insert(messages).values(newMessage)
  
  // Update lastMessageAt
  await db.update(conversations)
    .set({ lastMessageAt: new Date() })
    .where(eq(conversations.id, targetConvoId))

  return NextResponse.json(newMessage)
}
