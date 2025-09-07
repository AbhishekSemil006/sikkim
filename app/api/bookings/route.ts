import { type NextRequest, NextResponse } from "next/server"

// Mock database - in real app this would be a proper database
const bookings: any[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const requiredFields = ["monasteryId", "fullName", "email", "phone", "date", "timeSlot", "visitors"]
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 })
      }
    }

    // Create booking record
    const booking = {
      id: `BK${Date.now().toString().slice(-6)}`,
      ...body,
      status: "confirmed",
      createdAt: new Date().toISOString(),
      totalCost: calculateTotalCost(body.monasteryId, body.visitors),
    }

    // Save to mock database
    bookings.push(booking)

    // In real app, you would:
    // 1. Save to database
    // 2. Send confirmation email
    // 3. Update monastery availability
    // 4. Process payment if required

    return NextResponse.json({
      success: true,
      booking: {
        id: booking.id,
        status: booking.status,
        totalCost: booking.totalCost,
      },
    })
  } catch (error) {
    console.error("Booking error:", error)
    return NextResponse.json({ error: "Failed to process booking" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const bookingId = searchParams.get("id")

  if (bookingId) {
    const booking = bookings.find((b) => b.id === bookingId)
    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 })
    }
    return NextResponse.json({ booking })
  }

  // Return all bookings (for admin)
  return NextResponse.json({ bookings })
}

function calculateTotalCost(monasteryId: string, visitors: string): number {
  const fees = {
    rumtek: 100,
    pemayangtse: 80,
    tashiding: 90,
  }

  const fee = fees[monasteryId as keyof typeof fees] || 100
  return fee * Number.parseInt(visitors)
}
