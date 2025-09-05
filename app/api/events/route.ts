import { type NextRequest, NextResponse } from "next/server"

// Mock events data
const events = [
  {
    id: 1,
    title: "Tech Innovation Summit 2024",
    date: "2024-03-15",
    time: "09:00 AM",
    venue: "San Francisco Convention Center",
    description: "Join industry leaders for cutting-edge tech discussions",
    image: "/futuristic-tech-conference-with-holographic-displa.jpg",
    price: 299,
    attendees: 1250,
  },
  {
    id: 2,
    title: "Digital Marketing Masterclass",
    date: "2024-03-22",
    time: "02:00 PM",
    venue: "Virtual Event",
    description: "Learn advanced digital marketing strategies",
    image: "/neon-music-festival-with-laser-lights-and-crowd.jpg",
    price: 149,
    attendees: 850,
  },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get("search")

  let filteredEvents = events

  if (search) {
    filteredEvents = events.filter(
      (event) =>
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.description.toLowerCase().includes(search.toLowerCase()),
    )
  }

  return NextResponse.json({ events: filteredEvents })
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  const newEvent = {
    id: events.length + 1,
    ...body,
    attendees: 0,
  }

  events.push(newEvent)

  return NextResponse.json({ event: newEvent, message: "Event created successfully" })
}
