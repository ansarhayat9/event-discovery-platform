import { type NextRequest, NextResponse } from "next/server"

// Mock RSVP storage
const rsvps = new Map()

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const eventId = params.id
  const body = await request.json()

  const rsvpData = {
    eventId,
    name: body.name,
    email: body.email,
    timestamp: new Date().toISOString(),
  }

  // Store RSVP
  if (!rsvps.has(eventId)) {
    rsvps.set(eventId, [])
  }
  rsvps.get(eventId).push(rsvpData)

  return NextResponse.json({
    message: "RSVP successful",
    rsvp: rsvpData,
  })
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const eventId = params.id
  const eventRsvps = rsvps.get(eventId) || []

  return NextResponse.json({
    eventId,
    rsvps: eventRsvps,
    count: eventRsvps.length,
  })
}
