"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, Clock, Users, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
} from "date-fns"

// Mock events data - in real app this would come from database
const eventsData = [
  {
    id: "1",
    title: "Losar Festival",
    description: "Tibetan New Year celebration with traditional dances, prayers, and community feast.",
    date: "2025-02-15",
    time: "09:00",
    duration: "Full Day",
    monastery: "Rumtek Monastery",
    monasteryId: "rumtek",
    location: "East Sikkim",
    type: "Festival",
    category: "Religious",
    maxAttendees: 200,
    currentAttendees: 45,
    image: "/losar-festival-tibetan-new-year-celebration.jpg",
    details:
      "Join us for the most important festival in the Tibetan calendar. Experience traditional mask dances, butter sculptures, and participate in community prayers for prosperity and peace.",
  },
  {
    id: "2",
    title: "Morning Meditation",
    description: "Daily guided meditation session for inner peace and spiritual growth.",
    date: "2025-02-10",
    time: "06:00",
    duration: "1 hour",
    monastery: "Pemayangtse Monastery",
    monasteryId: "pemayangtse",
    location: "West Sikkim",
    type: "Meditation",
    category: "Spiritual Practice",
    maxAttendees: 30,
    currentAttendees: 12,
    image: "/morning-meditation-monastery-peaceful.jpg",
    details:
      "Start your day with tranquility. Our experienced monks guide you through traditional Buddhist meditation techniques in the serene atmosphere of our prayer hall.",
  },
  {
    id: "3",
    title: "Bhumchu Festival",
    description: "Sacred water ceremony believed to predict the coming year's fortune.",
    date: "2025-03-08",
    time: "10:00",
    duration: "4 hours",
    monastery: "Tashiding Monastery",
    monasteryId: "tashiding",
    location: "West Sikkim",
    type: "Ceremony",
    category: "Religious",
    maxAttendees: 150,
    currentAttendees: 78,
    image: "/bhumchu-festival-sacred-water-ceremony.jpg",
    details:
      "Witness the ancient ritual where sacred water is revealed from a sealed pot, believed to foretell the year ahead. A deeply spiritual experience unique to Tashiding.",
  },
  {
    id: "4",
    title: "Chaam Dance Performance",
    description: "Traditional masked dance depicting the victory of good over evil.",
    date: "2025-02-28",
    time: "14:00",
    duration: "3 hours",
    monastery: "Pemayangtse Monastery",
    monasteryId: "pemayangtse",
    location: "West Sikkim",
    type: "Cultural Dance",
    category: "Cultural",
    maxAttendees: 100,
    currentAttendees: 23,
    image: "/chaam-dance-traditional-masked-performance.jpg",
    details:
      "Experience the mesmerizing Chaam dance performed by monks in elaborate costumes and masks, representing the eternal struggle between good and evil forces.",
  },
  {
    id: "5",
    title: "Kagyu Monlam",
    description: "Great Prayer Festival with collective prayers for world peace.",
    date: "2025-03-20",
    time: "08:00",
    duration: "Full Day",
    monastery: "Rumtek Monastery",
    monasteryId: "rumtek",
    location: "East Sikkim",
    type: "Prayer Ceremony",
    category: "Religious",
    maxAttendees: 300,
    currentAttendees: 156,
    image: "/kagyu-monlam-prayer-festival-monks.jpg",
    details:
      "Join thousands in collective prayers for world peace and harmony. This significant event brings together the entire Kagyu community for spiritual unity.",
  },
  {
    id: "6",
    title: "Buddha Purnima",
    description: "Celebration of Buddha's birth, enlightenment, and death.",
    date: "2025-05-12",
    time: "05:00",
    duration: "Full Day",
    monastery: "Pemayangtse Monastery",
    monasteryId: "pemayangtse",
    location: "West Sikkim",
    type: "Religious Festival",
    category: "Religious",
    maxAttendees: 250,
    currentAttendees: 89,
    image: "/buddha-purnima-celebration-monastery.jpg",
    details:
      "Commemorate the three most important events in Buddha's life with special prayers, teachings, and community celebrations throughout the day.",
  },
]

export default function CulturalCalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedMonastery, setSelectedMonastery] = useState<string>("all")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [view, setView] = useState<"month" | "list">("month")
  const [selectedEvent, setSelectedEvent] = useState<(typeof eventsData)[0] | null>(null)

  const monasteries = [
    { id: "all", name: "All Monasteries" },
    { id: "rumtek", name: "Rumtek Monastery" },
    { id: "pemayangtse", name: "Pemayangtse Monastery" },
    { id: "tashiding", name: "Tashiding Monastery" },
  ]

  const categories = [
    { id: "all", name: "All Categories" },
    { id: "Religious", name: "Religious" },
    { id: "Cultural", name: "Cultural" },
    { id: "Spiritual Practice", name: "Spiritual Practice" },
  ]

  // Filter events based on selected filters
  const filteredEvents = eventsData.filter((event) => {
    const monasteryMatch = selectedMonastery === "all" || event.monasteryId === selectedMonastery
    const categoryMatch = selectedCategory === "all" || event.category === selectedCategory
    return monasteryMatch && categoryMatch
  })

  // Get events for current month
  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const getEventsForDate = (date: Date) => {
    return filteredEvents.filter((event) => isSameDay(new Date(event.date), date))
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate(direction === "prev" ? subMonths(currentDate, 1) : addMonths(currentDate, 1))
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
                <h1 className="font-serif text-xl font-bold text-foreground">Cultural Calendar</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Filters and Controls */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <Select value={selectedMonastery} onValueChange={setSelectedMonastery}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Select Monastery" />
              </SelectTrigger>
              <SelectContent>
                {monasteries.map((monastery) => (
                  <SelectItem key={monastery.id} value={monastery.id}>
                    {monastery.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Select Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Tabs value={view} onValueChange={(value) => setView(value as "month" | "list")} className="w-full lg:w-auto">
            <TabsList>
              <TabsTrigger value="month">Month View</TabsTrigger>
              <TabsTrigger value="list">List View</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <Tabs value={view} className="w-full">
          {/* Month View */}
          <TabsContent value="month" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-serif text-2xl">{format(currentDate, "MMMM yyyy")}</CardTitle>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")}>
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date())}>
                      Today
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => navigateMonth("next")}>
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {monthDays.map((day) => {
                    const dayEvents = getEventsForDate(day)
                    const isCurrentMonth = isSameMonth(day, currentDate)
                    const isDayToday = isToday(day)

                    return (
                      <div
                        key={day.toISOString()}
                        className={`min-h-[100px] p-2 border rounded-lg ${
                          isCurrentMonth ? "bg-background" : "bg-muted/30"
                        } ${isDayToday ? "ring-2 ring-primary" : ""}`}
                      >
                        <div className={`text-sm font-medium mb-1 ${isDayToday ? "text-primary" : ""}`}>
                          {format(day, "d")}
                        </div>
                        <div className="space-y-1">
                          {dayEvents.slice(0, 2).map((event) => (
                            <Dialog key={event.id}>
                              <DialogTrigger asChild>
                                <div
                                  className="text-xs p-1 rounded cursor-pointer hover:opacity-80 transition-opacity"
                                  style={{
                                    backgroundColor:
                                      event.category === "Religious"
                                        ? "hsl(var(--primary))"
                                        : event.category === "Cultural"
                                          ? "hsl(var(--secondary))"
                                          : "hsl(var(--accent))",
                                    color: "white",
                                  }}
                                  onClick={() => setSelectedEvent(event)}
                                >
                                  {event.title}
                                </div>
                              </DialogTrigger>
                            </Dialog>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-muted-foreground">+{dayEvents.length - 2} more</div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* List View */}
          <TabsContent value="list" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => (
                <Card key={event.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="font-serif text-lg mb-2">{event.title}</CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                          <div className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {format(new Date(event.date), "MMM d, yyyy")}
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
                        {event.currentAttendees}/{event.maxAttendees} attending
                      </div>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedEvent(event)}>
                            View Details
                          </Button>
                        </DialogTrigger>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Event Detail Modal */}
        {selectedEvent && (
          <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl">{selectedEvent.title}</DialogTitle>
                <DialogDescription className="text-base">{selectedEvent.description}</DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <img
                  src={selectedEvent.image || "/placeholder.svg"}
                  alt={selectedEvent.title}
                  className="w-full h-48 object-cover rounded-lg"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">Date & Time</p>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(selectedEvent.date), "PPPP")} at {selectedEvent.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">Duration</p>
                        <p className="text-sm text-muted-foreground">{selectedEvent.duration}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">Location</p>
                        <p className="text-sm text-muted-foreground">{selectedEvent.monastery}</p>
                        <p className="text-xs text-muted-foreground">{selectedEvent.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">Attendance</p>
                        <p className="text-sm text-muted-foreground">
                          {selectedEvent.currentAttendees} of {selectedEvent.maxAttendees} registered
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">About This Event</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{selectedEvent.details}</p>
                </div>

                <div className="flex space-x-3">
                  <Button className="flex-1 bg-secondary hover:bg-secondary/90">
                    <Calendar className="w-4 h-4 mr-2" />
                    Register for Event
                  </Button>
                  <Button variant="outline" className="bg-transparent" asChild>
                    <Link href={`/monastery/${selectedEvent.monasteryId}`}>View Monastery</Link>
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}
