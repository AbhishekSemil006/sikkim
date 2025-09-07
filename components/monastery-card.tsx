import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Cloud, Star, Camera, Calendar } from "lucide-react"
import Link from "next/link"

interface MonasteryCardProps {
  id: string
  name: string
  location: string
  description: string
  weather: string
  image: string
  rating?: number
  upcomingEvents?: number
}

export function MonasteryCard({
  id,
  name,
  location,
  description,
  weather,
  image,
  rating = 5,
  upcomingEvents = 0,
}: MonasteryCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative">
        <img
          src={image || "/placeholder.svg"}
          alt={name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
          <Cloud className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">{weather}</span>
        </div>
        <Badge className="absolute top-4 left-4 bg-secondary">
          <MapPin className="w-3 h-3 mr-1" />
          {location}
        </Badge>
        {upcomingEvents > 0 && (
          <Badge className="absolute bottom-4 left-4 bg-accent">
            <Calendar className="w-3 h-3 mr-1" />
            {upcomingEvents} Events
          </Badge>
        )}
      </div>
      <CardHeader>
        <CardTitle className="font-serif text-xl">{name}</CardTitle>
        <CardDescription className="text-pretty">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
            ))}
          </div>
          <div className="flex space-x-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/monastery/${id}`}>
                <Camera className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
          asChild
        >
          <Link href={`/monastery/${id}`}>View Details</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
