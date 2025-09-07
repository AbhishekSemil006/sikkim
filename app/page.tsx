"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Calendar } from "lucide-react"
import { MonasteryCard } from "@/components/monastery-card"
import { EventCard } from "@/components/event-card"
import PWAInstallPrompt from "@/components/pwa-install-prompt"
import Link from "next/link"

// Sample events for homepage preview
const upcomingEvents = [
  {
    id: "1",
    title: "Losar Festival",
    description: "Tibetan New Year celebration with traditional dances and prayers.",
    date: "2025-02-15",
    time: "09:00",
    monastery: "Rumtek Monastery",
    monasteryId: "rumtek",
    location: "East Sikkim",
    type: "Festival",
    category: "Religious",
    currentAttendees: 45,
    maxAttendees: 200,
  },
  {
    id: "2",
    title: "Morning Meditation",
    description: "Daily guided meditation session for inner peace and spiritual growth.",
    date: "2025-02-10",
    time: "06:00",
    monastery: "Pemayangtse Monastery",
    monasteryId: "pemayangtse",
    location: "West Sikkim",
    type: "Meditation",
    category: "Spiritual Practice",
    currentAttendees: 12,
    maxAttendees: 30,
  },
  {
    id: "3",
    title: "Bhumchu Festival",
    description: "Sacred water ceremony believed to predict the coming year's fortune.",
    date: "2025-03-08",
    time: "10:00",
    monastery: "Tashiding Monastery",
    monasteryId: "tashiding",
    location: "West Sikkim",
    type: "Ceremony",
    category: "Religious",
    currentAttendees: 78,
    maxAttendees: 150,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-sm">S</span>
              </div>
              <h1 className="font-serif text-xl font-bold text-foreground">Sikkim Monasteries</h1>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Home
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                About Us
              </a>
              <a href="#explore" className="text-muted-foreground hover:text-primary transition-colors">
                Directory
              </a>
              <Link href="/calendar" className="text-muted-foreground hover:text-primary transition-colors">
                Culture
              </Link>
              <Link href="/map" className="text-muted-foreground hover:text-primary transition-colors">
                Visit
              </Link>
            </nav>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href="/admin">Admin Login</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative py-32 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-09-07%20134600-79RFBXxA66h4IQlyYWp1LivVpk9GON.png')`,
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
            Discover the Spiritual Heart of Sikkim
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto text-pretty">
            Explore the ancient monasteries of Sikkim, where spirituality meets breathtaking landscapes. Immerse
            yourself in the rich cultural heritage and serene beauty of these sacred sites.
          </p>
          <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3">
            Plan Your Visit
          </Button>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  placeholder="Search monasteries by name or location..."
                  className="pl-10 h-12"
                  onChange={(e) => {
                    // Basic search functionality - filter monasteries
                    const searchTerm = e.target.value.toLowerCase()
                    console.log("[v0] Search term:", searchTerm)
                  }}
                />
              </div>
              <Button variant="outline" className="h-12 px-6 bg-transparent" asChild>
                <Link href="/map">
                  <MapPin className="w-5 h-5 mr-2" />
                  View on Map
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Monastery Grid */}
      <section id="explore" className="py-16">
        <div className="container mx-auto px-4">
          <h3 className="font-serif text-3xl font-bold text-center mb-12">Popular Sikkim Monasteries</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <MonasteryCard
              id="rumtek"
              name="Rumtek Monastery"
              location="East Sikkim"
              description="The largest monastery in Sikkim, known for its golden stupa and traditional architecture."
              weather="15°C"
              image="/rumtek-monastery-sikkim-buddhist-temple-golden-roo.jpg"
              rating={5}
              upcomingEvents={2}
            />
            <MonasteryCard
              id="pemayangtse"
              name="Pemayangtse Monastery"
              location="West Sikkim"
              description="One of the oldest monasteries, offering panoramic views of the Kanchenjunga range."
              weather="12°C"
              image="/pemayangtse-monastery-sikkim-mountain-view-buddhis.jpg"
              rating={5}
              upcomingEvents={2}
            />
            <MonasteryCard
              id="tashiding"
              name="Tashiding Monastery"
              location="West Sikkim"
              description="Sacred monastery believed to cleanse sins of devotees who visit with pure heart."
              weather="14°C"
              image="/tashiding-monastery-sikkim-hilltop-buddhist-temple.jpg"
              rating={5}
              upcomingEvents={2}
            />
            <MonasteryCard
              id="enchey"
              name="Enchey Monastery"
              location="East Sikkim"
              description="Beautiful monastery with stunning views of Gangtok and surrounding mountains."
              weather="16°C"
              image="/enchey-monastery-gangtok-mountain-view.jpg"
              rating={4}
              upcomingEvents={1}
            />
            <MonasteryCard
              id="dubdi"
              name="Dubdi Monastery"
              location="West Sikkim"
              description="The oldest monastery in Sikkim, founded in 1701 by Lhatsun Chempo."
              weather="13°C"
              image="/dubdi-monastery-oldest-sikkim-forest.jpg"
              rating={4}
              upcomingEvents={1}
            />
            <MonasteryCard
              id="phensang"
              name="Phensang Monastery"
              location="North Sikkim"
              description="Remote monastery offering spectacular views of the Himalayas."
              weather="10°C"
              image="/phensang-monastery-north-sikkim-himalayan-view.jpg"
              rating={4}
              upcomingEvents={1}
            />
          </div>
        </div>
      </section>

      {/* Cultural Calendar Preview */}
      <section id="calendar" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="font-serif text-3xl font-bold mb-4">Upcoming Cultural Events</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
              Join us for traditional festivals, meditation sessions, and cultural celebrations throughout the year.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          <div className="text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/calendar">
                <Calendar className="w-5 h-5 mr-2" />
                View Full Calendar
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-serif font-bold text-sm">S</span>
                </div>
                <h4 className="font-serif text-lg font-bold">Sikkim Monasteries</h4>
              </div>
              <p className="text-muted-foreground text-sm text-pretty">
                Preserving and sharing the sacred heritage of Sikkim's monasteries through digital innovation.
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Explore</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Virtual Tours
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Monasteries
                  </a>
                </li>
                <li>
                  <Link href="/calendar" className="hover:text-primary transition-colors">
                    Cultural Events
                  </Link>
                </li>
                <li>
                  <Link href="/map" className="hover:text-primary transition-colors">
                    Interactive Map
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Services</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Book Visits
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Audio Guides
                  </a>
                </li>
                <li>
                  <Link href="/calendar" className="hover:text-primary transition-colors">
                    Event Calendar
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Offline Access
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Contact</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Gangtok, Sikkim</li>
                <li>info@sikkimmonasteries.org</li>
                <li>+91 98765 43210</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Sikkim Monasteries Digital Heritage. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <PWAInstallPrompt />
    </div>
  )
}
