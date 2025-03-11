import Image from 'next/image'
import { UsersTable } from '@/components/users-table'

export default function Home() {
  return (
    <main className="container p-6 max-w-7xl mx-auto">
      <Image src="/logo.png" alt="CipherStash" width={200} height={40} />
      <h1 className="text-3xl font-bold my-6">Protect.js demo</h1>
      <UsersTable />
    </main>
  )
}
