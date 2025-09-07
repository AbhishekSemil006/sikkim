import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"
import Link from "next/link"

interface BookingButtonProps {
  monasteryId: string
  variant?: "default" | "outline" | "secondary"
  size?: "sm" | "default" | "lg"
  className?: string
}

export function BookingButton({
  monasteryId,
  variant = "default",
  size = "default",
  className = "",
}: BookingButtonProps) {
  return (
    <Button variant={variant} size={size} className={className} asChild>
      <Link href={`/book/${monasteryId}`}>
        <Calendar className="w-4 h-4 mr-2" />
        Book Visit
      </Link>
    </Button>
  )
}
