import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const data = await request.json()

    // Mock order creation - just store in localStorage-like structure and return success
    // In production, this would save to database
    const orderId = Math.random().toString(36).substr(2, 9)

    // Simulate successful order creation
    return NextResponse.json(
      {
        orderId,
        status: 'confirmed',
        message: 'Order placed successfully',
        data: {
          customer: data.customer,
          address: data.address,
          items: data.items,
          total: data.total,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Order error:', error)
    return NextResponse.json(
      { error: 'Failed to create order', orderId: '12345' },
      { status: 500 }
    )
  }
}
