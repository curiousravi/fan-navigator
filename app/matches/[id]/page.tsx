import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { TORONTO_MATCHES } from "@/lib/data/matches"
import { NEARBY_BY_VENUE } from "@/lib/data/nearby"
import { MatchHero } from "@/components/matches/MatchHero"
import { VenueCard } from "@/components/location/VenueCard"
import { NearbyPlaceCard } from "@/components/location/NearbyPlaceCard"

export async function generateStaticParams() {
  return TORONTO_MATCHES.map((match) => ({
    id: match.id,
  }));
}

// Next.js 15 requires async params
export default async function MatchPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const match = TORONTO_MATCHES.find(m => m.id === params.id)
  
  if (!match) return notFound()

  const allNearby = NEARBY_BY_VENUE['toronto-stadium'] || []
  const preMatch = allNearby.filter(p => p.category === 'restaurant' || p.category === 'bar')
  const gettingHome = allNearby.filter(p => p.category === 'transit')
  const explore = allNearby.filter(p => p.category !== 'restaurant' && p.category !== 'bar' && p.category !== 'transit')

  const transitTips = [
    '509 Harbourfront Streetcar → Exhibition Loop (end of line)',
    'Exhibition GO Station — 4 min walk from stadium gates',
    'Rideshare drop-off: Princes Blvd & Manitoba Dr',
  ]

  return (
    <main className="min-h-screen bg-surface-1 pb-24">
      <div className="bg-white px-4 pt-4 pb-2 sticky top-0 z-40 border-b border-surface-2 flex items-center">
        <Link href="/" className="p-2 -ml-2 text-ink-primary hover:bg-surface-2 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <span className="font-bold text-[15px] ml-1">Match Details</span>
      </div>

      <div className="px-4 py-6 max-w-md mx-auto space-y-8">
        <section>
          <MatchHero match={match} />
        </section>

        <section>
          <h2 className="text-[17px] font-bold text-ink-primary mb-4">Getting There</h2>
          <VenueCard 
            venue={match.venue}
            address={match.venue_address}
            lat={match.venue_lat}
            lng={match.venue_lng}
            transit_tips={transitTips}
            extra={
              <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3">
                <p className="text-[13px] text-amber-800 font-bold mb-0.5">Arrive by</p>
                <p className="text-[12px] text-amber-700 leading-snug">Recommend 90 min before kickoff for Group stage, 2 hours for knockout.</p>
                {/* TODO Phase 2: Show live transit disruptions from TTC API */}
              </div>
            }
          />
        </section>

        <section>
          <h2 className="text-[17px] font-bold text-ink-primary mb-4">Before the Match</h2>
          <div className="grid grid-cols-1 gap-4">
            {preMatch.map(place => (
              <NearbyPlaceCard key={place.id} place={place} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-[17px] font-bold text-ink-primary mb-4">Getting Home</h2>
          <div className="grid grid-cols-1 gap-4">
            {gettingHome.map(place => (
              <NearbyPlaceCard key={place.id} place={place} />
            ))}
          </div>
        </section>

        {explore.length > 0 && (
          <section>
            <h2 className="text-[17px] font-bold text-ink-primary mb-4">Explore Nearby</h2>
            <div className="grid grid-cols-1 gap-4">
              {explore.map(place => (
                <NearbyPlaceCard key={place.id} place={place} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
