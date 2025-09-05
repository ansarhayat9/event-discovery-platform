"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Users, Clock, Heart } from "lucide-react"
import { Event, sampleEvents } from "@/lib/events-data"
import { EventFilters } from "@/components/event-filters"
import { EventCard } from "@/components/event-card"


export function FeaturedEvents() {
  const [allEvents, setAllEvents] = useState<Event[]>(sampleEvents)
  const [filteredEvents, setFilteredEvents] = useState<Event[]>(sampleEvents)
  const [showAllEvents, setShowAllEvents] = useState(false)

  useEffect(() => {
    setFilteredEvents(allEvents)
  }, [allEvents])

  const handleFilteredEvents = (events: Event[]) => {
    setFilteredEvents(events)
  }

  const featuredEvents = allEvents.filter(event => event.featured)
  const displayEvents = showAllEvents ? filteredEvents : featuredEvents

  return (
    <section id="events" className="py-16 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-64 h-64 gradient-theme opacity-10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 gradient-theme opacity-5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {showAllEvents ? "All" : "Featured"}{" "}
            <span className="theme-text">Events</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {showAllEvents 
              ? "Discover and filter through all available events to find your perfect match."
              : "Discover handpicked events that promise unforgettable experiences and cutting-edge innovation."
            }
          </p>
        </div>

        {/* Search and Filters */}
        {showAllEvents && (
          <EventFilters 
            events={allEvents} 
            onFilteredEvents={handleFilteredEvents}
          />
        )}

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayEvents.map((event, index) => (
            <div
              key={event.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <EventCard event={event} />
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {showAllEvents && filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <div className="glass-card p-8 rounded-xl max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-foreground mb-2">No events found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria or filters to find more events.
              </p>
              <Button 
                onClick={() => setFilteredEvents(allEvents)}
                className="gradient-theme-glow text-white"
              >
                Show All Events
              </Button>
            </div>
          </div>
        )}

        {/* Toggle Button */}
        <div className="text-center">
          <Button
            size="lg"
            variant="outline"
            onClick={() => setShowAllEvents(!showAllEvents)}
            className="neumorphic hover:neon-glow transition-all duration-300 bg-transparent"
          >
            {showAllEvents ? "Show Featured Only" : "View All Events"}
          </Button>
        </div>

        {/* Results Count */}
        {showAllEvents && (
          <div className="text-center mt-4">
            <p className="text-muted-foreground">
              Showing {filteredEvents.length} of {allEvents.length} events
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
