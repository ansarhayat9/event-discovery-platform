"use client"

import { TrendingUp, Users, Calendar, MapPin } from "lucide-react"

const stats = [
  {
    id: 1,
    icon: Calendar,
    value: "10,000+",
    label: "Events Hosted",
    description: "Successfully organized events across the globe",
    color: "from-primary to-secondary",
  },
  {
    id: 2,
    icon: Users,
    value: "500K+",
    label: "Happy Attendees",
    description: "People who found their perfect events",
    color: "from-secondary to-accent",
  },
  {
    id: 3,
    icon: MapPin,
    value: "150+",
    label: "Cities Worldwide",
    description: "Global reach across major metropolitan areas",
    color: "from-accent to-primary",
  },
  {
    id: 4,
    icon: TrendingUp,
    value: "98%",
    label: "Satisfaction Rate",
    description: "Consistently high ratings from our community",
    color: "from-primary to-accent",
  },
]

export function StatsSection() {
  return (
    <section className="py-16 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Millions
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Join a thriving community of event organizers and attendees who trust EventSphere for their most important
            moments.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <div
                key={stat.id}
                className="text-center group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon Container */}
                <div className="relative mb-6">
                  <div
                    className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center glass-card group-hover:neon-glow transition-all duration-500 animate-float`}
                  >
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                </div>

                {/* Stats Content */}
                <div className="glass-card p-6 rounded-2xl group-hover:neon-glow transition-all duration-500">
                  <div
                    className={`text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                  >
                    {stat.value}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                    {stat.label}
                  </h3>
                  <p className="text-sm text-muted-foreground text-pretty">{stat.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 glass-card p-8 rounded-2xl">
          <h3 className="text-2xl font-bold mb-4">
            Ready to Create Your Next{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Event?</span>
          </h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto text-pretty">
            Join thousands of successful event organizers who trust EventSphere to bring their vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-xl font-semibold hover:from-secondary hover:to-primary transition-all duration-300 neon-glow">
              Start Creating
            </button>
            <button className="px-8 py-3 neumorphic text-foreground rounded-xl font-semibold hover:neon-glow transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
