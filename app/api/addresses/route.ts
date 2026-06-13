import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { userAddresses } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const session = await auth.api.getSession({ headers: await headers() })
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const addresses = await db
      .select()
      .from(userAddresses)
      .where(eq(userAddresses.userId, session.user.id))

    return NextResponse.json(addresses)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch addresses' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({ headers: await headers() })
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const data = await request.json()

    const result = await db
      .insert(userAddresses)
      .values({
        userId: session.user.id,
        name: data.name,
        street: data.street,
        city: data.city,
        postalCode: data.postalCode,
        phone: data.phone,
        latitude: data.latitude?.toString(),
        longitude: data.longitude?.toString(),
        isDefault: data.isDefault,
      })
      .returning()

    return NextResponse.json(result[0])
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create address' },
      { status: 500 }
    )
  }
}
