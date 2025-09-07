import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import {
  MapPin,
  Calendar,
  Camera,
  Cloud,
  Clock,
  Phone,
  Mail,
  Download,
  ArrowLeft,
  Navigation,
  Wind,
  Droplets,
  FileText,
  Search,
  BookOpen,
  Palette,
} from "lucide-react"
import Link from "next/link"
import { BookingButton } from "@/components/booking-button"

// Mock data - in real app this would come from database
const monasteryData = {
  rumtek: {
    id: "rumtek",
    name: "Rumtek Monastery",
    location: "East Sikkim",
    description: "The largest monastery in Sikkim, known for its golden stupa and traditional architecture.",
    fullDescription:
      "Rumtek Monastery, also called the Dharmachakra Centre, is a gompa located in the Indian state of Sikkim near the capital Gangtok. It is the seat-in-exile of the Gyalwang Karmapa, inaugurated in 1966 by the 16th Karmapa. Built in the 1960s, it is one of the most significant monasteries of Tibetan Buddhism outside Tibet.",
    image: "/rumtek-monastery-sikkim-buddhist-temple-golden-roo.jpg",
    gallery: [
      "/rumtek-monastery-sikkim-buddhist-temple-golden-roo.jpg",
      "/rumtek-monastery-interior-golden-buddha.jpg",
      "/rumtek-monastery-prayer-wheels-tibetan.jpg",
      "/rumtek-monastery-courtyard-mountain-view.jpg",
    ],
    weather: {
      temperature: "15°C",
      condition: "Partly Cloudy",
      humidity: "68%",
      windSpeed: "12 km/h",
    },
    history:
      "Founded in the 1960s by the 16th Karmapa, Rumtek Monastery serves as the main seat of the Karma Kagyu lineage outside Tibet. The monastery houses many precious relics and artifacts brought from Tibet.",
    visitingHours: "6:00 AM - 6:00 PM",
    bestTimeToVisit: "October to December, March to May",
    nearbyAttractions: ["Gangtok", "Tsomgo Lake", "Baba Harbhajan Singh Temple"],
    events: [
      { name: "Losar Festival", date: "Feb 15, 2025", type: "Festival" },
      { name: "Kagyu Monlam", date: "Mar 20, 2025", type: "Prayer Ceremony" },
    ],
    archives: {
      manuscripts: 24,
      murals: 18,
      documents: 12,
    },
  },
  pemayangtse: {
    id: "pemayangtse",
    name: "Pemayangtse Monastery",
    location: "West Sikkim",
    description: "One of the oldest monasteries, offering panoramic views of the Kanchenjunga range.",
    fullDescription:
      "Pemayangtse Monastery is a Buddhist monastery in Pemayangtse, near Pelling in the northeastern Indian state of Sikkim. Planned, designed and founded by Lama Lhatsun Chempo in 1705, it is one of the oldest and premier monasteries of Sikkim.",
    image: "/pemayangtse-monastery-sikkim-mountain-view-buddhis.jpg",
    gallery: [
      "/pemayangtse-monastery-sikkim-mountain-view-buddhis.jpg",
      "/pemayangtse-monastery-kanchenjunga-view.jpg",
      "/pemayangtse-monastery-ancient-architecture.jpg",
      "/pemayangtse-monastery-prayer-hall.jpg",
    ],
    weather: {
      temperature: "12°C",
      condition: "Clear Sky",
      humidity: "72%",
      windSpeed: "8 km/h",
    },
    history:
      "Built in 1705, Pemayangtse is one of the oldest monasteries in Sikkim. It belongs to the Nyingma order and houses ancient murals and sculptures.",
    visitingHours: "7:00 AM - 5:00 PM",
    bestTimeToVisit: "October to December, March to May",
    nearbyAttractions: ["Pelling", "Khecheopalri Lake", "Rabdentse Ruins"],
    events: [
      { name: "Chaam Dance", date: "Feb 28, 2025", type: "Cultural Dance" },
      { name: "Buddha Purnima", date: "May 12, 2025", type: "Religious Festival" },
    ],
    archives: {
      manuscripts: 24,
      murals: 18,
      documents: 12,
    },
  },
  tashiding: {
    id: "tashiding",
    name: "Tashiding Monastery",
    location: "West Sikkim",
    description: "Sacred monastery believed to cleanse sins of devotees who visit with pure heart.",
    fullDescription:
      "Tashiding Monastery is a Buddhist monastery of the Nyingma sect of Tibetan Buddhism in Western Sikkim, northeastern India. It is located on top of the hill rising between the Rathong chu and the Rangeet River.",
    image: "/tashiding-monastery-sikkim-hilltop-buddhist-temple.jpg",
    gallery: [
      "/tashiding-monastery-sikkim-hilltop-buddhist-temple.jpg",
      "/tashiding-monastery-hilltop-sacred-site.jpg",
      "/tashiding-monastery-prayer-flags-colorful.jpg",
      "/tashiding-monastery-valley-view-sikkim.jpg",
    ],
    weather: {
      temperature: "14°C",
      condition: "Misty",
      humidity: "78%",
      windSpeed: "15 km/h",
    },
    history:
      "Founded in 1641, Tashiding is considered one of the most sacred monasteries in Sikkim. The name means 'the devoted central glory'.",
    visitingHours: "6:00 AM - 6:00 PM",
    bestTimeToVisit: "October to December, March to May",
    nearbyAttractions: ["Yuksom", "Khecheopalri Lake", "Dubdi Monastery"],
    events: [
      { name: "Bhumchu Festival", date: "Mar 8, 2025", type: "Sacred Water Ceremony" },
      { name: "Saga Dawa", date: "Jun 2, 2025", type: "Buddha's Enlightenment" },
    ],
    archives: {
      manuscripts: 24,
      murals: 18,
      documents: 12,
    },
  },
}

export default function MonasteryDetailPage({ params }: { params: { id: string } }) {
  const monastery = monasteryData[params.id as keyof typeof monasteryData]

  if (!monastery) {
    return <div>Monastery not found</div>
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-serif font-bold text-sm">S</span>
                </div>
                <h1 className="font-serif text-xl font-bold text-foreground">Sikkim Monasteries</h1>
              </div>
            </div>
            <BookingButton
              monasteryId={monastery.id}
              variant="default"
              className="bg-secondary hover:bg-secondary/90"
            />
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative h-96 overflow-hidden">
        <img src={monastery.image || "/placeholder.svg"} alt={monastery.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 pb-8">
            <div className="text-white">
              <Badge className="mb-4 bg-secondary">
                <MapPin className="w-3 h-3 mr-1" />
                {monastery.location}
              </Badge>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-balance">{monastery.name}</h1>
              <p className="text-xl text-white/90 max-w-2xl text-pretty">{monastery.fullDescription}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="gallery">Gallery</TabsTrigger>
                <TabsTrigger value="tour">360° Tour</TabsTrigger>
                <TabsTrigger value="archives">Archives</TabsTrigger>
                <TabsTrigger value="events">Events</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif">History & Significance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed text-pretty">{monastery.history}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif">Visitor Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-3">
                        <Clock className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-medium">Visiting Hours</p>
                          <p className="text-sm text-muted-foreground">{monastery.visitingHours}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Calendar className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-medium">Best Time to Visit</p>
                          <p className="text-sm text-muted-foreground">{monastery.bestTimeToVisit}</p>
                        </div>
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <p className="font-medium mb-2">Nearby Attractions</p>
                      <div className="flex flex-wrap gap-2">
                        {monastery.nearbyAttractions.map((attraction, index) => (
                          <Badge key={index} variant="outline">
                            {attraction}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="gallery" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {monastery.gallery.map((image, index) => (
                    <div key={index} className="relative group overflow-hidden rounded-lg">
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`${monastery.name} gallery ${index + 1}`}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="tour" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif flex items-center">
                      <Camera className="w-5 h-5 mr-2" />
                      360° Virtual Tour
                    </CardTitle>
                    <CardDescription>
                      Experience the monastery from the comfort of your home with our immersive virtual tour.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground mb-4">360° Virtual Tour</p>
                        <Button>
                          <Camera className="w-4 h-4 mr-2" />
                          Launch Virtual Tour
                        </Button>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Download Audio Guide
                      </Button>
                      <Button variant="outline" size="sm">
                        <Navigation className="w-4 h-4 mr-2" />
                        Get Directions
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="archives" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif flex items-center">
                      <FileText className="w-5 h-5 mr-2" />
                      Digital Archives
                    </CardTitle>
                    <CardDescription>
                      Explore our collection of digitized manuscripts, murals, and historical documents with AI-powered
                      search.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6">
                      <div className="flex gap-2 mb-4">
                        <div className="flex-1 relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                          <input
                            type="text"
                            placeholder="AI-powered search through archives..."
                            className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        <Button variant="outline">
                          <Search className="w-4 h-4 mr-2" />
                          Search
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <Card className="border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors">
                        <CardContent className="p-6 text-center">
                          <BookOpen className="w-12 h-12 text-primary mx-auto mb-4" />
                          <h3 className="font-semibold mb-2">Ancient Manuscripts</h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            Digitized Buddhist texts and prayer books dating back centuries
                          </p>
                          <Badge variant="secondary">{monastery.archives.manuscripts} Documents</Badge>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors">
                        <CardContent className="p-6 text-center">
                          <Palette className="w-12 h-12 text-primary mx-auto mb-4" />
                          <h3 className="font-semibold mb-2">Sacred Murals</h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            High-resolution images of traditional wall paintings and artwork
                          </p>
                          <Badge variant="secondary">{monastery.archives.murals} Images</Badge>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors">
                        <CardContent className="p-6 text-center">
                          <FileText className="w-12 h-12 text-primary mx-auto mb-4" />
                          <h3 className="font-semibold mb-2">Historical Documents</h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            Records, chronicles, and historical accounts of the monastery
                          </p>
                          <Badge variant="secondary">{monastery.archives.documents} Documents</Badge>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-semibold mb-2 flex items-center">
                        <Search className="w-4 h-4 mr-2" />
                        AI-Powered Features
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Intelligent text recognition and translation</li>
                        <li>• Automatic categorization by theme and period</li>
                        <li>• Cross-reference search across all documents</li>
                        <li>• Visual similarity matching for artwork</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="events" className="space-y-6">
                <div className="space-y-4">
                  {monastery.events.map((event, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="font-serif text-lg">{event.name}</CardTitle>
                          <Badge variant="secondary">{event.type}</Badge>
                        </div>
                        <CardDescription className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          {event.date}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Button variant="outline" size="sm">
                          Learn More
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Weather Widget */}
            <Card>
              <CardHeader>
                <CardTitle className="font-serif flex items-center">
                  <Cloud className="w-5 h-5 mr-2" />
                  Current Weather
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-primary mb-2">{monastery.weather.temperature}</div>
                  <p className="text-muted-foreground">{monastery.weather.condition}</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Droplets className="w-4 h-4 text-blue-500" />
                      <span className="text-sm">Humidity</span>
                    </div>
                    <span className="text-sm font-medium">{monastery.weather.humidity}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Wind className="w-4 h-4 text-gray-500" />
                      <span className="text-sm">Wind Speed</span>
                    </div>
                    <span className="text-sm font-medium">{monastery.weather.windSpeed}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <BookingButton
                  monasteryId={monastery.id}
                  variant="default"
                  className="w-full bg-secondary hover:bg-secondary/90"
                />
                <Button variant="outline" className="w-full bg-transparent">
                  <Camera className="w-4 h-4 mr-2" />
                  Start Virtual Tour
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Download className="w-4 h-4 mr-2" />
                  Download Guide
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Navigation className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="text-sm">+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-primary" />
                  <span className="text-sm">info@{monastery.id}.org</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-sm">{monastery.location}, Sikkim</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
