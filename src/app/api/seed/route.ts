import { NextResponse } from 'next/server'
import { seedUsers } from '@/lib/data'

export async function GET() {
  try {
    await seedUsers()
    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully',
    })
  } catch (error) {
    console.error('Seed error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to seed database' },
      { status: 500 },
    )
  }
}
