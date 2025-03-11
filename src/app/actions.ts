'use server'

import { getUsers } from '@/lib/data'

export async function searchUsers() {
  return await getUsers()
}
