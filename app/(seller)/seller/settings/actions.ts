'use server'

import { auth } from '@/auth'
import { updateSetting } from '@/db/queries'
import { revalidatePath } from 'next/cache'

export async function updateSettingAction(key: string, value: string) {
  const session = await auth()
  const user = session?.user as any

  if (user?.role !== 'admin') {
    return { error: 'Unauthorized. Admin access required.' }
  }

  if (!key || value === undefined) {
    return { error: 'Invalid settings data.' }
  }

  try {
    await updateSetting(key, value)
    revalidatePath('/seller/settings')
    return { success: true }
  } catch (error) {
    console.error('Update Setting Error:', error)
    return { error: 'Failed to update setting.' }
  }
}
