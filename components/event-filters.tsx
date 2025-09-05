'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, Filter, X, MapPin, Calendar, DollarSign } from 'lucide-react'
import { Event, eventCategories, cities } from '@/lib/events-data'

interface EventFiltersProps {
  events: Event[]
  onFilteredEvents: (events: Event[]) => void
}

export function EventFilters({ events, onFilteredEvents }: EventFiltersProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedCity, setSelectedCity] = useState('All Cities')
  const [priceRange, setPriceRange] = useState('All')
  const [showFilters, setShowFilters] = useState(false)

  const handleFilter = () => {
    let filtered = events

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(event => event.category === selectedCategory)
    }

    // City filter
    if (selectedCity !== 'All Cities') {
      filtered = filtered.filter(event => event.city === selectedCity)
    }

    // Price filter
    if (priceRange !== 'All') {
      switch (priceRange) {
        case 'Free':
          filtered = filtered.filter(event => event.price === 0)
          break
        case 'Under $50':
          filtered = filtered.filter(event => event.price < 50)
          break
        case '$50 - $100':
          filtered = filtered.filter(event => event.price >= 50 && event.price <= 100)
          break
        case '$100 - $200':
          filtered = filtered.filter(event => event.price >= 100 && event.price <= 200)
          break
        case 'Over $200':
          filtered = filtered.filter(event => event.price > 200)
          break
      }
    }

    onFilteredEvents(filtered)
  }

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedCategory('All')
    setSelectedCity('All Cities')
    setPriceRange('All')
    onFilteredEvents(events)
  }

  const hasActiveFilters = searchTerm || selectedCategory !== 'All' || selectedCity !== 'All Cities' || priceRange !== 'All'

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input
          type="text"
          placeholder="Search events, categories, or tags..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 pr-4 py-3 text-lg glass border-primary/20 focus:border-primary/50"
          onKeyPress={(e) => e.key === 'Enter' && handleFilter()}
        />
      </div>

      {/* Filter Toggle */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="border-primary/30 hover:bg-primary/10 hover:border-primary/50 bg-transparent"
        >
          <Filter className="w-4 h-4 mr-2" />
          Filters
          {hasActiveFilters && (
            <span className="ml-2 px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
              Active
            </span>
          )}
        </Button>
        
        {hasActiveFilters && (
          <Button
            variant="ghost"
            onClick={clearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4 mr-2" />
            Clear All
          </Button>
        )}
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="glass-card p-6 rounded-xl mb-6 animate-slide-up">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center">
                <Filter className="w-4 h-4 mr-2" />
                Category
              </label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="glass border-primary/20">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {eventCategories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* City Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                Location
              </label>
              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger className="glass border-primary/20">
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center">
                <DollarSign className="w-4 h-4 mr-2" />
                Price Range
              </label>
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="glass border-primary/20">
                  <SelectValue placeholder="Select price range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Prices</SelectItem>
                  <SelectItem value="Free">Free</SelectItem>
                  <SelectItem value="Under $50">Under $50</SelectItem>
                  <SelectItem value="$50 - $100">$50 - $100</SelectItem>
                  <SelectItem value="$100 - $200">$100 - $200</SelectItem>
                  <SelectItem value="Over $200">Over $200</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Apply Filters Button */}
          <div className="flex justify-end mt-6">
            <Button
              onClick={handleFilter}
              className="gradient-theme-glow text-white hover:scale-105 transition-all duration-300"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      )}

      {/* Quick Filter Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        <span className="text-sm text-muted-foreground mr-2">Quick filters:</span>
        {['Free', 'This Week', 'Nearby', 'Popular'].map((tag) => (
          <Button
            key={tag}
            variant="outline"
            size="sm"
            className="border-primary/20 hover:bg-primary/10 hover:border-primary/50 bg-transparent text-xs"
            onClick={() => {
              if (tag === 'Free') {
                setPriceRange('Free')
                handleFilter()
              }
            }}
          >
            {tag}
          </Button>
        ))}
      </div>
    </div>
  )
}