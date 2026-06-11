"use client"
import * as React from "react"
import { Music, Utensils, Trophy, Tv, Camera, Users } from "lucide-react"
import { Card } from "../ui/Card"
import { Badge } from "../ui/Badge"
import { AddToPlanButton } from "../plan/AddToPlanButton"
import type { FanFestActivity } from "@/lib/types"

const categoryIcons = {
  music: Music,
  food: Utensils,
  skills: Trophy,
  viewing: Tv,
  culture: Camera,
  family: Users
}

export function ActivityCard({ activity }: { activity: FanFestActivity }) {
  const Icon = categoryIcons[activity.category] || Trophy

  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="bg-surface-1 p-2 rounded-lg text-fifa-red">
          <Icon className="w-5 h-5" />
        </div>
        <Badge variant={activity.is_free ? 'free' : 'paid'}>
          {activity.is_free ? 'Free' : 'Paid'}
        </Badge>
      </div>

      <h3 className="text-[15px] font-bold text-ink-primary mb-1">{activity.name}</h3>
      <p className="text-[13px] text-ink-muted mb-3 flex-none">{activity.schedule} • {activity.location_name}</p>
      
      <p className="text-[13px] text-ink-secondary mb-4 flex-grow">{activity.description}</p>

      <div className="flex flex-wrap gap-1 mb-4">
        {activity.tags.map((tag, idx) => (
          <span key={idx} className="bg-surface-2 text-ink-secondary text-[11px] px-2 py-0.5 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      <div className="border-t border-surface-2 pt-3 mt-auto">
        <AddToPlanButton 
          item={{
            type: 'fanfest',
            ref_id: activity.id,
            name: activity.name,
            time_start: '',
            duration_min: 60,
            lat: activity.lat,
            lng: activity.lng
          }}
          className="w-full bg-surface-1 h-9 text-xs"
        />
      </div>
    </Card>
  )
}
