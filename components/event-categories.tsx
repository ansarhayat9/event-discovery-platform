"use client"

import { Button } from "@/components/ui/button"
import { Music, Briefcase, Palette, Gamepad2, Utensils, GraduationCap, Heart, Dumbbell } from "lucide-react"

const categories = [
  {
    id: 1,
    name: "Music & Concerts",
    icon: Music,
    count: 1250,
    color: "from-pink-500 to-purple-600",
    description: "Live performances and festivals",
  },
  {
    id: 2,
    name: "Business & Networking",
    icon: Briefcase,
    count: 890,
    color: "from-blue-500 to-cyan-600",
    description: "Professional development events",
  },
  {
    id: 3,
    name: "Arts & Culture",
    icon: Palette,
    count: 650,
    color: "from-orange-500 to-red-600",
    description: "Exhibitions and cultural experiences",
  },
  {
    id: 4,
    name: "Gaming & Tech",
    icon: Gamepad2,
    count: 420,
    color: "from-green-500 to-emerald-600",
    description: "Gaming tournaments and tech meetups",
  },
  {
    id: 5,
    name: "Food & Drink",
    icon: Utensils,
    count: 780,
    color: "from-yellow-500 to-orange-600",
    description: "Culinary experiences and tastings",
  },
  {
    id: 6,
    name: "Education",
    icon: GraduationCap,
    count: 560,
    color: "from-indigo-500 to-purple-600",
    description: "Workshops and learning sessions",
  },
  {
    id: 7,
    name: "Health & Wellness",
    icon: Heart,
    count: 340,
    color: "from-rose-500 to-pink-600",
    description: "Wellness and mindfulness events",
  },
  {
    id: 8,
    name: "Sports & Fitness",
    icon: Dumbbell,
    count: 920,
    color: "from-teal-500 to-blue-600",
    description: "Athletic events and fitness classes",
  },
]

export function EventCategories() {
  return (
    <section id="categories" className="py-16 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-br from-accent/10 to-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Explore{" "}
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">Categories</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Find events that match your interests across diverse categories and communities.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <div
                key={category.id}
                className="glass-card p-6 rounded-2xl group hover:neon-glow transition-all duration-500 cursor-pointer animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 animate-pulse-glow`}
                >
                  <IconComponent className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 text-pretty">{category.description}</p>

                {/* Stats */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-primary">{category.count.toLocaleString()} events</span>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 neumorphic"
                  >
                    Explore
                  </Button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Browse All Categories */}
        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-gradient-to-r from-secondary to-accent hover:from-accent hover:to-secondary transition-all duration-300 neon-glow"
          >
            Browse All Categories
          </Button>
        </div>
      </div>
    </section>
  )
}
