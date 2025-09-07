"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CalendarIcon, ArrowLeft, MapPin, Clock, Users, Phone, Mail, User } from "lucide-react"
import { format } from "date-fns"
import Link from "next/link"
import { cn } from "@/lib/utils"

// Mock monastery data - in real app this would come from database
const monasteryData = {
  rumtek: {
    id: "rumtek",
    name: "Rumtek Monastery",
    location: "East Sikkim",
    image: "/rumtek-monastery-sikkim-buddhist-temple-golden-roo.jpg",
    visitingHours: "6:00 AM - 6:00 PM",
    maxVisitors: 50,
    bookingFee: 100,
  },
  pemayangtse: {
    id: "pemayangtse",
    name: "Pemayangtse Monastery",
    location: "West Sikkim",
    image: "/pemayangtse-monastery-sikkim-mountain-view-buddhis.jpg",
    visitingHours: "7:00 AM - 5:00 PM",
    maxVisitors: 30,
    bookingFee: 80,
  },
  tashiding: {
    id: "tashiding",
    name: "Tashiding Monastery",
    location: "West Sikkim",
    image: "/tashiding-monastery-sikkim-hilltop-buddhist-temple.jpg",
    visitingHours: "6:00 AM - 6:00 PM",
    maxVisitors: 40,
    bookingFee: 90,
  },
}

export default function BookingPage({ params }: { params: { monasteryId: string } }) {
  const monastery = monasteryData[params.monasteryId as keyof typeof monasteryData]
  const [date, setDate] = useState<Date>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    visitors: "1",
    timeSlot: "",
    specialRequirements: "",
  })

  if (!monastery) {
    return <div>Monastery not found</div>
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // In real app, this would make an API call to save the booking
    console.log("Booking submitted:", {
      monastery: monastery.id,
      date,
      ...formData,
    })

    // Redirect to confirmation page
    window.location.href = `/book/confirmation?monastery=${monastery.id}&date=${date?.toISOString()}&visitors=${formData.visitors}`
  }

  const totalCost = Number.parseInt(formData.visitors) * monastery.bookingFee

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href={`/monastery/${monastery.id}`}>
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Monastery
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-serif font-bold text-sm">S</span>
                </div>
                <h1 className="font-serif text-xl font-bold text-foreground">Book Your Visit</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Book Your Visit</CardTitle>
                <CardDescription>Fill in your details to reserve your spiritual journey</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="font-serif text-lg font-semibold">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name *</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                          <Input
                            id="fullName"
                            placeholder="Enter your full name"
                            value={formData.fullName}
                            onChange={(e) => handleInputChange("fullName", e.target.value)}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Enter your phone number"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Visit Details */}
                  <div className="space-y-4">
                    <h3 className="font-serif text-lg font-semibold">Visit Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Preferred Date *</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal bg-transparent",
                                !date && "text-muted-foreground",
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {date ? format(date, "PPP") : "Pick a date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="timeSlot">Preferred Time *</Label>
                        <Select
                          value={formData.timeSlot}
                          onValueChange={(value) => handleInputChange("timeSlot", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select time slot" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="morning">Morning (8:00 AM - 12:00 PM)</SelectItem>
                            <SelectItem value="afternoon">Afternoon (12:00 PM - 4:00 PM)</SelectItem>
                            <SelectItem value="evening">Evening (4:00 PM - 6:00 PM)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="visitors">Number of Visitors *</Label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Select
                          value={formData.visitors}
                          onValueChange={(value) => handleInputChange("visitors", value)}
                        >
                          <SelectTrigger className="pl-10">
                            <SelectValue placeholder="Select number of visitors" />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: Math.min(10, monastery.maxVisitors) }, (_, i) => (
                              <SelectItem key={i + 1} value={(i + 1).toString()}>
                                {i + 1} {i === 0 ? "Person" : "People"}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Special Requirements */}
                  <div className="space-y-4">
                    <h3 className="font-serif text-lg font-semibold">Additional Information</h3>
                    <div className="space-y-2">
                      <Label htmlFor="specialRequirements">Special Requirements (Optional)</Label>
                      <Textarea
                        id="specialRequirements"
                        placeholder="Any special requirements, dietary restrictions, or accessibility needs..."
                        value={formData.specialRequirements}
                        onChange={(e) => handleInputChange("specialRequirements", e.target.value)}
                        rows={3}
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-secondary hover:bg-secondary/90"
                    size="lg"
                    disabled={
                      isSubmitting ||
                      !date ||
                      !formData.fullName ||
                      !formData.email ||
                      !formData.phone ||
                      !formData.timeSlot
                    }
                  >
                    {isSubmitting ? "Processing..." : `Confirm Booking - ₹${totalCost}`}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="space-y-6">
            {/* Monastery Info */}
            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Monastery Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <img
                    src={monastery.image || "/placeholder.svg"}
                    alt={monastery.name}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="font-serif text-lg font-semibold">{monastery.name}</h3>
                    <p className="text-muted-foreground flex items-center mt-1">
                      <MapPin className="w-4 h-4 mr-1" />
                      {monastery.location}
                    </p>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 mr-2" />
                    {monastery.visitingHours}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Booking Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="font-serif">Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="font-medium">{date ? format(date, "PPP") : "Not selected"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time:</span>
                    <span className="font-medium">
                      {formData.timeSlot
                        ? formData.timeSlot === "morning"
                          ? "Morning"
                          : formData.timeSlot === "afternoon"
                            ? "Afternoon"
                            : "Evening"
                        : "Not selected"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Visitors:</span>
                    <span className="font-medium">
                      {formData.visitors} {Number.parseInt(formData.visitors) === 1 ? "Person" : "People"}
                    </span>
                  </div>
                </div>
                <Separator />
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Price per person:</span>
                    <span>₹{monastery.bookingFee}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total:</span>
                    <span className="text-primary">₹{totalCost}</span>
                  </div>
                </div>
                <Badge variant="secondary" className="w-full justify-center">
                  Free cancellation up to 24 hours before visit
                </Badge>
              </CardContent>
            </Card>

            {/* Important Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-sm">Important Notes</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>• Please arrive 15 minutes before your scheduled time</p>
                <p>• Dress modestly and remove shoes before entering</p>
                <p>• Photography may be restricted in certain areas</p>
                <p>• Maintain silence and respect during your visit</p>
                <p>• Audio guides are available for download</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
