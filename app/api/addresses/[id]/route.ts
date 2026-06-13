import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { userAddresses } from '@/lib/db/schema'
import { and, eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth.api.getSession({ headers: await headers() })
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const id = parseInt(params.id)
    const data = await request.json()

    // If setting as default, unset other defaults
    if (data.isDefault) {
      await db
        .update(userAddresses)
        .set({ isDefault: false })
        .where(eq(userAddresses.userId, session.user.id))
    }

    const result = await db
      .update(userAddresses)
      .set({
        name: data.name,
        street: data.street,
        city: data.city,
        postalCode: data.postalCode,
        phone: data.phone,
        isDefault: data.isDefault,
        latitude: data.latitude?.toString(),
        longitude: data.longitude?.toString(),
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(userAddresses.id, id),
          eq(userAddresses.userId, session.user.id)
        )
      )
      .returning()

    if (result.length === 0) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    return NextResponse.json(result[0])
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update address' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth.api.getSession({ headers: await headers() })
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const id = parseInt(params.id)

    await db
      .delete(userAddresses)
      .where(
        and(
          eq(userAddresses.id, id),
          eq(userAddresses.userId, session.user.id)
        )
      )

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete address' },
      { status: 500 }
    )
  }
}
