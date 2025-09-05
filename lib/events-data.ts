export interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  city: string
  price: number
  category: string
  image: string
  organizer: string
  attendees: number
  maxAttendees: number
  tags: string[]
  featured: boolean
}

export const sampleEvents: Event[] = [
  {
    id: "1",
    title: "Tech Innovation Summit 2024",
    description: "Join industry leaders for a day of cutting-edge technology discussions, AI insights, and networking opportunities.",
    date: "2024-02-15",
    time: "09:00",
    location: "Convention Center",
    city: "San Francisco",
    price: 299,
    category: "Technology",
    image: "/futuristic-tech-conference-with-holographic-displa.jpg",
    organizer: "TechCorp Events",
    attendees: 1250,
    maxAttendees: 2000,
    tags: ["AI", "Innovation", "Networking"],
    featured: true
  },
  {
    id: "2",
    title: "Neon Music Festival",
    description: "Experience the ultimate electronic music festival with world-class DJs, laser shows, and immersive visuals.",
    date: "2024-03-22",
    time: "18:00",
    location: "Electric Park",
    city: "Los Angeles",
    price: 89,
    category: "Music",
    image: "/neon-music-festival-with-laser-lights-and-crowd.jpg",
    organizer: "Neon Productions",
    attendees: 8500,
    maxAttendees: 10000,
    tags: ["EDM", "Festival", "Nightlife"],
    featured: true
  },
  {
    id: "3",
    title: "Digital Art Gallery Opening",
    description: "Explore the future of art with holographic displays, VR installations, and interactive digital masterpieces.",
    date: "2024-02-28",
    time: "19:00",
    location: "Modern Art Museum",
    city: "New York",
    price: 45,
    category: "Art",
    image: "/digital-art-gallery-with-holographic-artworks.jpg",
    organizer: "Digital Arts Collective",
    attendees: 320,
    maxAttendees: 500,
    tags: ["Digital Art", "VR", "Holographic"],
    featured: true
  },
  {
    id: "4",
    title: "Startup Pitch Competition",
    description: "Watch innovative startups pitch their ideas to investors. Network with entrepreneurs and venture capitalists.",
    date: "2024-03-10",
    time: "14:00",
    location: "Innovation Hub",
    city: "Austin",
    price: 75,
    category: "Business",
    image: "/futuristic-tech-conference-with-holographic-displa.jpg",
    organizer: "Startup Central",
    attendees: 180,
    maxAttendees: 300,
    tags: ["Startup", "Investment", "Pitch"],
    featured: false
  },
  {
    id: "5",
    title: "Fitness & Wellness Expo",
    description: "Discover the latest in fitness technology, wellness trends, and healthy living with expert speakers.",
    date: "2024-03-18",
    time: "10:00",
    location: "Sports Complex",
    city: "Miami",
    price: 35,
    category: "Health",
    image: "/neon-music-festival-with-laser-lights-and-crowd.jpg",
    organizer: "Wellness World",
    attendees: 450,
    maxAttendees: 800,
    tags: ["Fitness", "Wellness", "Health"],
    featured: false
  },
  {
    id: "6",
    title: "Culinary Masterclass",
    description: "Learn from Michelin-starred chefs in this hands-on cooking experience with premium ingredients.",
    date: "2024-03-05",
    time: "16:00",
    location: "Culinary Institute",
    city: "Chicago",
    price: 150,
    category: "Food",
    image: "/digital-art-gallery-with-holographic-artworks.jpg",
    organizer: "Chef's Table Events",
    attendees: 25,
    maxAttendees: 30,
    tags: ["Cooking", "Chef", "Gourmet"],
    featured: false
  },
  {
    id: "7",
    title: "Gaming Tournament Finals",
    description: "Watch the best esports players compete for the championship title in this high-stakes tournament.",
    date: "2024-03-25",
    time: "20:00",
    location: "Gaming Arena",
    city: "Seattle",
    price: 25,
    category: "Gaming",
    image: "/futuristic-tech-conference-with-holographic-displa.jpg",
    organizer: "Esports Central",
    attendees: 2000,
    maxAttendees: 2500,
    tags: ["Gaming", "Esports", "Tournament"],
    featured: true
  },
  {
    id: "8",
    title: "Photography Workshop",
    description: "Master the art of photography with professional techniques, equipment demos, and outdoor shoots.",
    date: "2024-03-12",
    time: "09:00",
    location: "Art Studio",
    city: "Portland",
    price: 120,
    category: "Education",
    image: "/digital-art-gallery-with-holographic-artworks.jpg",
    organizer: "Photo Masters",
    attendees: 15,
    maxAttendees: 20,
    tags: ["Photography", "Workshop", "Creative"],
    featured: false
  }
]

export const eventCategories = [
  "All",
  "Technology",
  "Music",
  "Art",
  "Business",
  "Health",
  "Food",
  "Gaming",
  "Education"
]

export const cities = [
  "All Cities",
  "San Francisco",
  "Los Angeles",
  "New York",
  "Austin",
  "Miami",
  "Chicago",
  "Seattle",
  "Portland"
]
