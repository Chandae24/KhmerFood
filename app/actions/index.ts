'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import {
  products,
  userAddresses,
  orders,
  orderItems,
} from '@/lib/db/schema'
import { and, eq, desc } from 'drizzle-orm'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

// ========== PRODUCTS ==========
export async function getProducts() {
  return db.select().from(products).where(eq(products.available, true))
}

export async function getProductsByCategory(category: string) {
  return db
    .select()
    .from(products)
    .where(and(eq(products.available, true), eq(products.category, category)))
}

export async function getCategories() {
  const result = await db.selectDistinct({ category: products.category }).from(products)
  return result.map((r) => r.category)
}

// ========== ADDRESSES ==========
export async function getUserAddresses() {
  const userId = await getUserId()
  return db
    .select()
    .from(userAddresses)
    .where(eq(userAddresses.userId, userId))
    .orderBy(desc(userAddresses.createdAt))
}

export async function getDefaultAddress() {
  const userId = await getUserId()
  const result = await db
    .select()
    .from(userAddresses)
    .where(
      and(
        eq(userAddresses.userId, userId),
        eq(userAddresses.isDefault, true)
      )
    )
    .limit(1)
  return result[0] || null
}

export async function createAddress(data: {
  name: string
  street: string
  city: string
  postalCode?: string
  phone: string
  latitude?: number
  longitude?: number
  isDefault?: boolean
}) {
  const userId = await getUserId()

  // If this is the default address, unset other defaults
  if (data.isDefault) {
    await db
      .update(userAddresses)
      .set({ isDefault: false })
      .where(eq(userAddresses.userId, userId))
  }

  const result = await db
    .insert(userAddresses)
    .values({
      userId,
      ...data,
      latitude: data.latitude?.toString(),
      longitude: data.longitude?.toString(),
    })
    .returning()

  revalidatePath('/profile')
  return result[0]
}

export async function updateAddress(
  id: number,
  data: {
    name?: string
    street?: string
    city?: string
    postalCode?: string
    phone?: string
    latitude?: number
    longitude?: number
    isDefault?: boolean
  }
) {
  const userId = await getUserId()

  if (data.isDefault) {
    await db
      .update(userAddresses)
      .set({ isDefault: false })
      .where(eq(userAddresses.userId, userId))
  }

  const result = await db
    .update(userAddresses)
    .set({
      ...data,
      latitude: data.latitude?.toString(),
      longitude: data.longitude?.toString(),
      updatedAt: new Date(),
    })
    .where(and(eq(userAddresses.id, id), eq(userAddresses.userId, userId)))
    .returning()

  revalidatePath('/profile')
  return result[0]
}

export async function deleteAddress(id: number) {
  const userId = await getUserId()
  await db
    .delete(userAddresses)
    .where(and(eq(userAddresses.id, id), eq(userAddresses.userId, userId)))
  revalidatePath('/profile')
}

// ========== ORDERS ==========
export async function createOrder(data: {
  items: { productId: number; quantity: number }[]
  deliveryAddress: string
  phone: string
  notes?: string
  totalPrice: number
}) {
  const userId = await getUserId()

  const [order] = await db
    .insert(orders)
    .values({
      userId,
      status: 'confirmed',
      totalPrice: data.totalPrice.toString(),
      deliveryAddress: data.deliveryAddress,
      phone: data.phone,
      notes: data.notes,
    })
    .returning()

  // Insert order items
  for (const item of data.items) {
    const product = await db
      .select()
      .from(products)
      .where(eq(products.id, item.productId))
      .limit(1)

    if (product[0]) {
      await db.insert(orderItems).values({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        price: product[0].price,
      })
    }
  }

  revalidatePath('/')
  return order
}

export async function getOrders() {
  const userId = await getUserId()
  return db
    .select()
    .from(orders)
    .where(eq(orders.userId, userId))
    .orderBy(desc(orders.createdAt))
}

export async function getOrderById(id: number) {
  const userId = await getUserId()
  const [order] = await db
    .select()
    .from(orders)
    .where(and(eq(orders.id, id), eq(orders.userId, userId)))
  return order
}

export async function getOrderItems(orderId: number) {
  const userId = await getUserId()
  const order = await db
    .select()
    .from(orders)
    .where(and(eq(orders.id, orderId), eq(orders.userId, userId)))
    .limit(1)

  if (!order[0]) throw new Error('Order not found')

  return db.select().from(orderItems).where(eq(orderItems.orderId, orderId))
}

export async function updateOrderStatus(id: number, status: string) {
  const userId = await getUserId()

  const result = await db
    .update(orders)
    .set({ status, updatedAt: new Date() })
    .where(and(eq(orders.id, id), eq(orders.userId, userId)))
    .returning()

  revalidatePath('/')
  return result[0]
}
