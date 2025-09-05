import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturedEvents } from "@/components/featured-events"
import { EventCategories } from "@/components/event-categories"
import { StatsSection } from "@/components/stats-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-dark">
      <Header />
      <HeroSection />
      <FeaturedEvents />
      <EventCategories />
      <StatsSection />
      <Footer />
    </main>
  )
}
