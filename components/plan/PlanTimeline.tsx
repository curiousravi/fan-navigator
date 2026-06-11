"use client"
import * as React from "react"
import { Trash2, Calendar } from "lucide-react"
import { usePlan } from "@/hooks/usePlan"
import { Card } from "../ui/Card"
import { Badge } from "../ui/Badge"

export function PlanTimeline() {
  const { items, updateTime, removeItem } = usePlan()

  if (items.length === 0) {
    return (
      <div className="py-16 text-center flex flex-col items-center">
        {/* TODO Phase 2: Add AI Itinerary Builder — POST to /api/itinerary with Claude API */}
        <div className="w-20 h-20 bg-surface-2 rounded-full mb-6 flex items-center justify-center">
          <Calendar className="w-8 h-8 text-ink-muted" />
        </div>
        <p className="text-ink-muted text-[14px] px-8 leading-relaxed max-w-[280px]">
          Your plan is empty — add matches, Fan Fest activities, and nearby places as you explore.
        </p>
      </div>
    )
  }

  // Simple grouping: since PlanItem only has time_start ("HH:mm"), 
  // we will group matches vs other activities. 
  // For a true date-based grouping, PlanItem needs a date field.
  const grouped = items.reduce((acc, item) => {
    const group = item.type === 'match' ? 'Match Days' : 'Activities & Places'
    if (!acc[group]) acc[group] = []
    acc[group].push(item)
    return acc
  }, {} as Record<string, typeof items>)

  return (
    <div className="space-y-8">
      {Object.entries(grouped).map(([day, dayItems]) => (
        <div key={day}>
          <h3 className="text-[15px] font-bold text-ink-primary mb-3 pl-3 border-l-2 border-fifa-red">{day}</h3>
          <div className="space-y-3">
            {dayItems.map(item => (
              <Card key={item.id} className="flex flex-col gap-2 relative">
                <div className="flex justify-between items-start pr-8 mb-1">
                  <h4 className="text-[14px] font-bold text-ink-primary leading-snug">{item.name}</h4>
                  <Badge variant={item.type === 'match' ? 'match' : item.type === 'fanfest' ? 'fanfest' : 'transit'} className="shrink-0 ml-2">
                    {item.type}
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <input 
                    type="time" 
                    value={item.time_start || ""}
                    onChange={e => updateTime(item.id, e.target.value)}
                    className="text-[13px] bg-surface-1 border border-surface-2 rounded px-2 py-1.5 outline-none focus:ring-1 focus:ring-fifa-red font-medium text-ink-primary"
                  />
                  <span className="text-[12px] text-ink-muted font-medium">{item.duration_min} min</span>
                </div>
                <button 
                  onClick={() => removeItem(item.id)}
                  className="absolute top-4 right-4 text-ink-muted hover:text-red-600 transition-colors cursor-pointer p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
