"use client"
import * as React from "react"
import { MapPin } from "lucide-react"
import { Card } from "../ui/Card"
import { Button } from "../ui/Button"
import { DirectionsButton } from "./DirectionsButton"
import { openLocation } from "@/lib/maps/deeplink"

interface VenueCardProps {
  venue: string
  address: string
  lat: number
  lng: number
  transit_tips?: string[]
  extra?: React.ReactNode
}

export function VenueCard({ venue, address, lat, lng, transit_tips, extra }: VenueCardProps) {
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h3 className="text-[15px] font-bold text-ink-primary">{venue}</h3>
        <p className="text-[13px] text-ink-muted mt-1">{address}</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <DirectionsButton lat={lat} lng={lng} label={venue} className="w-full sm:w-auto" />
        <Button
          variant="ghost"
          className="w-full sm:w-auto"
          onClick={() => openLocation(lat, lng, venue)}
        >
          <MapPin className="mr-2 h-4 w-4" />
          View on Map
        </Button>
      </div>
      
      {/* TODO Phase 2: Add embedded Google Map tile using @googlemaps/js-api-loader */}

      {transit_tips && transit_tips.length > 0 && (
        <div className="mt-2 pt-4 border-t border-surface-2">
          <h4 className="text-sm font-semibold text-ink-primary mb-2">Getting here</h4>
          <ul className="list-disc pl-5 space-y-1">
            {transit_tips.map((tip, idx) => (
              <li key={idx} className="text-[13px] text-ink-secondary">{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {extra}
    </Card>
  )
}
