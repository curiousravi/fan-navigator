"use client"

import * as React from "react"
import { Navigation } from "lucide-react"
import { Button } from "../ui/Button"
import { openDirections } from "@/lib/maps/deeplink"

interface DirectionsButtonProps {
  lat: number
  lng: number
  label: string
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
}

export function DirectionsButton({ lat, lng, label, variant = 'primary', className }: DirectionsButtonProps) {
  return (
    <Button
      variant={variant}
      className={className}
      onClick={(e) => {
        e.stopPropagation()
        openDirections(lat, lng, label)
      }}
      aria-label={`Get directions to ${label}`}
    >
      <Navigation className="mr-2 h-4 w-4" />
      Get Directions
    </Button>
  )
}
