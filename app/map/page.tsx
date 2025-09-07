import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Navigation, ArrowLeft, Camera } from "lucide-react"
import Link from "next/link"

export default function InteractiveMapPage() {
  const monasteries = [
    {
      id: "rumtek",
      name: "Rumtek Monastery",
      location: "East Sikkim",
      coordinates: { lat: 27.3389, lng: 88.5583 },
      description: "The largest monastery in Sikkim",
      image: "/rumtek-monastery-sikkim-buddhist-temple-golden-roo.jpg",
    },
    {
      id: "pemayangtse",
      name: "Pemayangtse Monastery",
      location: "West Sikkim",
      coordinates: { lat: 27.2167, lng: 88.2167 },
      description: "One of the oldest monasteries",
      image: "/pemayangtse-monastery-sikkim-mountain-view-buddhis.jpg",
    },
    {
      id: "tashiding",
      name: "Tashiding Monastery",
      location: "West Sikkim",
      coordinates: { lat: 27.3333, lng: 88.2667 },
      description: "Sacred hilltop monastery",
      image: "/tashiding-monastery-sikkim-hilltop-buddhist-temple.jpg",
    },
  ]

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
                <h1 className="font-serif text-xl font-bold text-foreground">Interactive Map</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Area */}
          <div className="lg:col-span-2">
            <Card className="h-[600px]">
              <CardContent className="p-0 h-full">
                <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                  {/* Placeholder for actual map */}
                  <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100" />
                  <div className="text-center z-10">
                    <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">Interactive Map of Sikkim Monasteries</p>
                    <p className="text-sm text-muted-foreground">
                      Map integration with Mapbox/Google Maps would be implemented here
                    </p>
                  </div>

                  {/* Mock monastery markers */}
                  {monasteries.map((monastery, index) => (
                    <div
                      key={monastery.id}
                      className={`absolute w-8 h-8 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform ${
                        index === 0 ? "top-1/3 right-1/4" : index === 1 ? "bottom-1/3 left-1/4" : "top-1/2 left-1/3"
                      }`}
                      title={monastery.name}
                    >
                      <MapPin className="w-4 h-4 text-primary-foreground" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Monastery List */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold">Monasteries</h2>
            {monasteries.map((monastery) => (
              <Card key={monastery.id} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader className="pb-3">
                  <div className="flex items-start space-x-3">
                    <img
                      src={monastery.image || "/placeholder.svg"}
                      alt={monastery.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <CardTitle className="font-serif text-lg">{monastery.name}</CardTitle>
                      <CardDescription className="flex items-center mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {monastery.location}
                      </CardDescription>
                      <p className="text-sm text-muted-foreground mt-1">{monastery.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                      <Link href={`/monastery/${monastery.id}`}>
                        <Camera className="w-3 h-3 mr-1" />
                        View
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" className="bg-transparent">
                      <Navigation className="w-3 h-3 mr-1" />
                      Route
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
