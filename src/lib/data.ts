'use server'

import { db } from '../db'
import { users } from '../db/schema'
import { users as protectUsers } from '@/protect/schema'
import type { User } from '../db/schema'
import { protectClient } from '@/protect'
import type { EncryptedData } from '@cipherstash/protect'

export const getEmail = async (email: EncryptedData) => {
  const decryptedResult = await protectClient.decrypt(email)

  if (decryptedResult.failure) {
    console.error('Failed to decrypt data:', decryptedResult.failure.message)
    return 'Failed to decrypt data'
  }

  return decryptedResult.data || undefined
}

// Function to get users with search and sort parameters
export async function getUsers(): Promise<{
  users: User[]
}> {
  try {
    const query = db.select().from(users)
    const result: User[] | undefined = await query

    if (!result) {
      return { users: [] }
    }

    return { users: result }
  } catch (error) {
    console.error('Database error:', error)
    return { users: [] }
  }
}

// For development/testing purposes, you can seed the database with this function
export async function seedUsers() {
  try {
    // Check if users already exist
    const existingUsers = await db.select().from(users)

    const encryptedResult = await protectClient.bulkEncrypt(
      [
        { plaintext: 'john.doe@acme.com', id: '1' },
        { plaintext: 'jane.smith@microsft.com', id: '2' },
        { plaintext: 'alice.johnson@telstra.com.au', id: '3' },
        { plaintext: 'bob.brown@greens.gov.au', id: '4' },
        { plaintext: 'charlie.davis@infosec.io', id: '5' },
        { plaintext: 'diana.wilson@apple.com', id: '6' },
        { plaintext: 'edward.miller@starbucks.com', id: '7' },
        { plaintext: 'fiona.taylor@bunnings.com.au', id: '8' },
        { plaintext: 'george.thomas@dmx.de', id: '9' },
        { plaintext: 'hannah.clark@cabinet.gov.uk', id: '10' },
      ],
      {
        table: protectUsers,
        column: protectUsers.email,
      },
    )

    if (encryptedResult.failure) {
      console.error('Failed to encrypt data:', encryptedResult.failure.message)
      return
    }

    const encryptedPayloads = encryptedResult.data

    if (encryptedPayloads?.length === 0) {
      console.error('Failed to encrypt data:', encryptedResult.data)
      return
    }

    console.log('encrypted payloads', encryptedPayloads)

    if (existingUsers.length === 0) {
      console.log('sample users is empty')
      // Sample user data
      const sampleUsers = [
        {
          name: 'John Doe',
          email: encryptedPayloads?.[0].encryptedData,
        },
        {
          name: 'Jane Smith',
          email: encryptedPayloads?.[1].encryptedData,
        },
        {
          name: 'Alice Johnson',
          email: encryptedPayloads?.[2].encryptedData,
        },
        {
          name: 'Bob Brown',
          email: encryptedPayloads?.[3].encryptedData,
        },
        {
          name: 'Charlie Davis',
          email: encryptedPayloads?.[4].encryptedData,
        },
        {
          name: 'Diana Wilson',
          email: encryptedPayloads?.[5].encryptedData,
        },
        {
          name: 'Edward Miller',
          email: encryptedPayloads?.[6].encryptedData,
        },
        {
          name: 'Fiona Taylor',
          email: encryptedPayloads?.[7].encryptedData,
        },
        {
          name: 'George Thomas',
          email: encryptedPayloads?.[8].encryptedData,
        },
        {
          name: 'Hannah Clark',
          email: encryptedPayloads?.[9].encryptedData,
        },
      ]

      console.log('sameple users', sampleUsers)

      for (const user of sampleUsers) {
        // @ts-ignore
        await db.insert(users).values(user)
      }

      console.log('Database seeded with sample users')
    }
  } catch (error) {
    console.error('Error seeding database:', error)
  }
}
