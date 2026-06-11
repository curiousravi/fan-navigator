"use client"
import * as React from "react"
import Link from "next/link"
import { Home, Tent, Calendar } from "lucide-react"
import { format, parseISO } from "date-fns"
import { FAN_FEST_VENUE, FAN_FEST_ACTIVITIES } from "@/lib/data/fanfest"
import { NEARBY_FANFEST } from "@/lib/data/nearby"
import { VenueCard } from "@/components/location/VenueCard"
import { NearbyPlaceCard } from "@/components/location/NearbyPlaceCard"
import { ActivityCard } from "@/components/fanfest/ActivityCard"
import { ActivityFilter, type CategoryFilter } from "@/components/fanfest/ActivityFilter"

export default function FanFestPage() {
  const [filter, setFilter] = React.useState<CategoryFilter>('all')

  const filteredActivities = React.useMemo(() => {
    if (filter === 'all') return FAN_FEST_ACTIVITIES
    return FAN_FEST_ACTIVITIES.filter(a => a.category === filter)
  }, [filter])

  return (
    <main className="min-h-screen bg-surface-1 pb-24">
      <div className="bg-gradient-to-br from-green-600 to-emerald-800 text-white p-6 pt-12 pb-8 rounded-b-3xl mb-6 shadow-md">
        <h1 className="text-[22px] font-black mb-2 leading-tight">{FAN_FEST_VENUE.name}</h1>
        <p className="text-[14px] font-medium opacity-90 mb-1">
          {format(parseISO(FAN_FEST_VENUE.open_date), 'MMM d')} – {format(parseISO(FAN_FEST_VENUE.close_date), 'MMM d, yyyy')}
        </p>
        <p className="text-[13px] opacity-80">Daily • {FAN_FEST_VENUE.daily_hours}</p>
        {/* TODO Phase 2: Replace static FAN_FEST_ACTIVITIES with live CMS fetch */}
      </div>

      <div className="px-4 max-w-md mx-auto space-y-8">
        <section>
          <VenueCard 
            venue={FAN_FEST_VENUE.name}
            address={FAN_FEST_VENUE.address}
            lat={FAN_FEST_VENUE.lat}
            lng={FAN_FEST_VENUE.lng}
            transit_tips={FAN_FEST_VENUE.transit_tips}
          />
        </section>

        <section>
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-[17px] font-bold text-ink-primary">Activities</h2>
          </div>
          <ActivityFilter selected={filter} onChange={setFilter} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredActivities.map(activity => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
            {filteredActivities.length === 0 && (
              <div className="py-8 text-center text-ink-muted col-span-full text-sm">
                No activities found for this category.
              </div>
            )}
          </div>
        </section>

        <section>
          <h2 className="text-[17px] font-bold text-ink-primary mb-4">Explore Nearby</h2>
          <div className="grid grid-cols-1 gap-4">
            {NEARBY_FANFEST.map(place => (
              <NearbyPlaceCard key={place.id} place={place} />
            ))}
          </div>
        </section>
      </div>

      {/* Sticky Bottom Navigation */}
      <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-surface-2 px-6 py-3 flex justify-between items-center max-w-md mx-auto z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <Link href="/" className="flex flex-col items-center gap-1 text-ink-muted hover:text-ink-primary transition-colors">
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        <Link href="/fanfest" className="flex flex-col items-center gap-1 text-fifa-red">
          <Tent className="w-6 h-6" />
          <span className="text-[10px] font-medium">Fan Fest</span>
        </Link>
        <Link href="/plan" className="flex flex-col items-center gap-1 text-ink-muted hover:text-ink-primary transition-colors">
          <Calendar className="w-6 h-6" />
          <span className="text-[10px] font-medium">My Plan</span>
        </Link>
      </nav>
    </main>
  )
}
