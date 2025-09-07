"use client"

import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Calendar, MapPin, Users, Download, Mail, Home } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"

// Mock monastery data
const monasteryData = {
  rumtek: { name: "Rumtek Monastery", location: "East Sikkim" },
  pemayangtse: { name: "Pemayangtse Monastery", location: "West Sikkim" },
  tashiding: { name: "Tashiding Monastery", location: "West Sikkim" },
}

export default function BookingConfirmationPage() {
  const searchParams = useSearchParams()
  const monasteryId = searchParams.get("monastery")
  const dateStr = searchParams.get("date")
  const visitors = searchParams.get("visitors")

  const monastery = monasteryId ? monasteryData[monasteryId as keyof typeof monasteryData] : null
  const date = dateStr ? new Date(dateStr) : null
  const bookingId = `BK${Date.now().toString().slice(-6)}`

  if (!monastery || !date) {
    return <div>Invalid booking information</div>
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-serif font-bold text-sm">S</span>
            </div>
            <h1 className="font-serif text-xl font-bold text-foreground">Sikkim Monasteries</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Success Message */}
          <div className="text-center mb-8">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Booking Confirmed!</h1>
            <p className="text-muted-foreground text-lg">
              Your spiritual journey has been successfully booked. We look forward to welcoming you.
            </p>
          </div>

          {/* Booking Details */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="font-serif flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Booking Details
              </CardTitle>
              <CardDescription>Booking ID: {bookingId}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold mb-2">Monastery</h3>
                  <p className="text-muted-foreground">{monastery.name}</p>
                  <p className="text-sm text-muted-foreground flex items-center mt-1">
                    <MapPin className="w-3 h-3 mr-1" />
                    {monastery.location}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Visit Date</h3>
                  <p className="text-muted-foreground">{format(date, "PPPP")}</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span>
                    Visitors: {visitors} {Number.parseInt(visitors || "1") === 1 ? "Person" : "People"}
                  </span>
                </div>
                <Badge variant="secondary">Confirmed</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="font-serif">What's Next?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium">Confirmation Email</h4>
                    <p className="text-sm text-muted-foreground">
                      A detailed confirmation email has been sent to your registered email address.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Download className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium">Audio Guide</h4>
                    <p className="text-sm text-muted-foreground">
                      Download the audio guide for an enhanced spiritual experience during your visit.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Calendar className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium">Arrival Instructions</h4>
                    <p className="text-sm text-muted-foreground">
                      Please arrive 15 minutes before your scheduled time. Dress modestly and bring valid ID.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="flex-1 bg-secondary hover:bg-secondary/90">
              <Download className="w-4 h-4 mr-2" />
              Download Audio Guide
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent">
              <Mail className="w-4 h-4 mr-2" />
              Email Booking Details
            </Button>
          </div>

          {/* Return Home */}
          <div className="text-center mt-8">
            <Button variant="ghost" asChild>
              <Link href="/">
                <Home className="w-4 h-4 mr-2" />
                Return to Home
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
