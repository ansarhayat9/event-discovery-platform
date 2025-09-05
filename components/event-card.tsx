'use client'

import { Event } from '@/lib/events-data'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, MapPin, Users, DollarSign, Clock } from 'lucide-react'
import Image from 'next/image'

interface EventCardProps {
  event: Event
}

export function EventCard({ event }: EventCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    })
  }

  const formatPrice = (price: number) => {
    return price === 0 ? 'Free' : `$${price}`
  }

  const getAttendancePercentage = () => {
    return Math.round((event.attendees / event.maxAttendees) * 100)
  }

  return (
    <div className="glass-card p-6 rounded-xl hover:scale-105 transition-all duration-300 group cursor-pointer">
      {/* Event Image */}
      <div className="relative mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
        <Image
          src={event.image}
          alt={event.title}
          width={400}
          height={200}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/placeholder.jpg';
          }}
        />
        {event.featured && (
          <Badge className="absolute top-3 left-3 gradient-theme text-white shadow-lg">
            Featured
          </Badge>
        )}
        <div className="absolute top-3 right-3">
          <Badge variant="secondary" className="bg-black/70 text-white border-0 backdrop-blur-sm">
            {event.category}
          </Badge>
        </div>
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* Event Content */}
      <div className="space-y-4">
        {/* Title and Description */}
        <div>
          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
            {event.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2">
            {event.description}
          </p>
        </div>

        {/* Event Details */}
        <div className="space-y-2">
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 mr-2" />
            {formatDate(event.date)} at {event.time}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mr-2" />
            {event.location}, {event.city}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="w-4 h-4 mr-2" />
            {event.attendees.toLocaleString()} / {event.maxAttendees.toLocaleString()} attendees
            <div className="ml-2 w-16 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full gradient-theme transition-all duration-300"
                style={{ width: `${getAttendancePercentage()}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {event.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs border-primary/20">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center text-lg font-bold text-primary">
            <DollarSign className="w-5 h-5 mr-1" />
            {formatPrice(event.price)}
          </div>
          <Button 
            size="sm" 
            className="gradient-theme-glow text-white hover:scale-105 transition-all duration-300"
          >
            View Details
          </Button>
        </div>

        {/* Organizer */}
        <div className="text-xs text-muted-foreground">
          by {event.organizer}
        </div>
      </div>
    </div>
  )
}
