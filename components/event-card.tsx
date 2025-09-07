"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Clock, Users } from "lucide-react"
import { format } from "date-fns"

interface EventCardProps {
  event: {
    id: string
    title: string
    description: string
    date: string
    time: string
    monastery: string
    monasteryId: string
    location: string
    type: string
    category: string
    currentAttendees: number
    maxAttendees: number
  }
  onViewDetails?: () => void
}

export function EventCard({ event, onViewDetails }: EventCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="font-serif text-lg mb-2">{event.title}</CardTitle>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
              <div className="flex items-center">
                <Calendar className="w-3 h-3 mr-1" />
                {format(new Date(event.date), "MMM d")}
              </div>
              <div className="flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {event.time}
              </div>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="w-3 h-3 mr-1" />
              {event.monastery}
            </div>
          </div>
          <Badge
            variant="secondary"
            className={
              event.category === "Religious"
                ? "bg-primary text-primary-foreground"
                : event.category === "Cultural"
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-accent text-accent-foreground"
            }
          >
            {event.type}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <CardDescription className="mb-4 text-pretty">{event.description}</CardDescription>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="w-3 h-3 mr-1" />
            {event.currentAttendees}/{event.maxAttendees}
          </div>
          <Button variant="outline" size="sm" onClick={onViewDetails}>
            Learn More
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
