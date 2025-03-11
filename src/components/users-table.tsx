'use client'

import type React from 'react'

import { useState, useEffect } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { searchUsers } from '@/app/actions'
import { EyeClosed, EyeIcon } from 'lucide-react'
import type { EncryptedData } from '@cipherstash/protect'
import { Button } from './ui/button'
import { getEmail } from '@/lib/data'
import type { User } from '@/db/schema'

// Demo of on demand decryption with a "View data" button
function EmailCell({ email }: { email: EncryptedData }) {
  const [decryptedEmail, setDecryptedEmail] = useState<string | undefined>(
    undefined,
  )

  return (
    <TableCell>
      {decryptedEmail ? (
        <div className="flex items-center space-x-4">
          <span>{decryptedEmail}</span>
          <Button
            variant="ghost"
            onMouseDown={() => {
              setDecryptedEmail(undefined)
            }}
          >
            <EyeClosed className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="flex items-center space-x-4">
          <span>*READACTED*</span>
          <Button
            variant="ghost"
            onMouseDown={async () => {
              const decryptedEmail = await getEmail(email)
              setDecryptedEmail(decryptedEmail)
            }}
          >
            <EyeIcon className="h-4 w-4" />
          </Button>
        </div>
      )}
    </TableCell>
  )
}

export function UsersTable() {
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Fetch users when search query or sort direction changes
  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true)
      try {
        const data = await searchUsers()
        setUsers(data.users)
      } catch (error) {
        console.error('Failed to fetch users:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchUsers()
  }, [])

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>
                <div className="flex items-center space-x-1">
                  <span>Email</span>
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  Loading...
                </TableCell>
              </TableRow>
            ) : users.length > 0 ? (
              users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.id}</TableCell>
                  <TableCell>{user.name}</TableCell>
                  <EmailCell email={user.email} />
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center">
                  No users found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
