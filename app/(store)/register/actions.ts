'use server'

import { db } from '@/db'
import { users } from '@/db/schema'
import { eq } from 'drizzle-orm'
import bcrypt from 'bcryptjs'

export async function registerBuyerAction(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const company = formData.get('company') as string

  if (!email || !password || !name) {
    return { error: 'Please fill in all required fields' }
  }

  try {
    // 1. Check if user already exists
    const [existingUser] = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, email))
      .limit(1)

    if (existingUser) {
      return { error: 'An account with this email already exists' }
    }

    // 2. Hash password
    const passwordHash = await bcrypt.hash(password, 10)

    // 3. Create user with 'buyer' role
    await db.insert(users).values({
      id: crypto.randomUUID(),
      email,
      passwordHash,
      name,
      company: company || null,
      role: 'buyer', // Force buyer role for public registrations
      createdAt: new Date(),
    })

    return { success: true }
  } catch (err) {
    console.error('Registration error:', err)
    return { error: 'An unexpected error occurred. Please try again later.' }
  }
}
