import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const data = await request.json()

    // In a real app, you would save this to a database or send an email
    console.log('Contact form submission:', data)

    // Validate the data
    if (!data.name || !data.email || !data.message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // TODO: Save to database or send email
    // For now, just return success
    return NextResponse.json({
      success: true,
      message: 'Thank you for your message',
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process contact form' },
      { status: 500 }
    )
  }
}
