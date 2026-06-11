"use client"
import * as React from "react"
import { Card } from "../ui/Card"
import { Badge } from "../ui/Badge"
import { DirectionsButton } from "./DirectionsButton"
import { AddToPlanButton } from "../plan/AddToPlanButton"
import { openLocation } from "@/lib/maps/deeplink"
import type { CuratedPlace } from "@/lib/types"

export function NearbyPlaceCard({ place }: { place: CuratedPlace }) {
  return (
    <Card 
      className="cursor-pointer hover:shadow-md transition-shadow flex flex-col h-full"
      onClick={() => openLocation(place.lat, place.lng, place.name)}
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-[14px] font-bold text-ink-primary leading-tight pr-2">{place.name}</h4>
        <Badge variant={place.category === 'transit' ? 'transit' : 'completed'} className="shrink-0">
          {place.category}
        </Badge>
      </div>
      
      <div className="mb-2 flex items-center justify-between text-[12px] text-ink-muted">
        <span>{place.distance_label}</span>
        {place.timing && <span className="font-medium text-ink-secondary">{place.timing}</span>}
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {place.tags.slice(0, 3).map((tag, idx) => (
          <span key={idx} className="bg-surface-2 text-ink-secondary text-[11px] px-2 py-0.5 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      {place.tip && (
        <p className="text-[12px] text-ink-muted italic border-l-2 border-surface-2 pl-2 mb-4">
          {place.tip}
        </p>
      )}

      <div className="flex gap-2 mt-auto pt-3 border-t border-surface-1" onClick={e => e.stopPropagation()}>
        <DirectionsButton lat={place.lat} lng={place.lng} label={place.name} variant="secondary" className="flex-1 text-xs h-8 px-2" />
        <AddToPlanButton
          item={{
            type: 'place',
            ref_id: place.id,
            name: place.name,
            time_start: '',
            duration_min: 60,
            lat: place.lat,
            lng: place.lng
          }}
          className="flex-1 h-8 px-2 bg-surface-1"
        />
      </div>
    </Card>
  )
}
