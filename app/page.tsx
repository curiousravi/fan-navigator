import { Home, Tent, Calendar } from "lucide-react"
import Link from "next/link"
import { MatchCard } from "@/components/matches/MatchCard"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { TORONTO_MATCHES } from "@/lib/data/matches"
import { FAN_FEST_VENUE } from "@/lib/data/fanfest"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-surface-1 pb-20">
      <div className="bg-fifa-red text-white p-6 pt-12 pb-8 rounded-b-3xl mb-6 shadow-md bg-gradient-to-br from-fifa-red to-fifa-dark">
        <h1 className="text-3xl font-black mb-2">FIFA World Cup 2026</h1>
        <h2 className="text-[15px] font-medium opacity-90 mb-3">Toronto • 6 Matches • June 12 – July 2</h2>
        <p className="text-[13px] opacity-80 leading-snug">Your match guide, Fan Fest finder, and visit planner</p>
      </div>

      <div className="px-4 max-w-md mx-auto space-y-8">
        <section>
          <h2 className="text-lg font-bold text-ink-primary mb-4">Toronto Matches</h2>
          <div className="space-y-4">
            {TORONTO_MATCHES.map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-ink-primary mb-4">Fan Fest is open</h2>
          <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border-emerald-200">
            <h3 className="font-bold text-ink-primary text-base mb-1">{FAN_FEST_VENUE.name}</h3>
            <p className="text-[13px] text-ink-muted mb-4 font-medium">Daily • {FAN_FEST_VENUE.daily_hours}</p>
            <Link href="/fanfest" className="block">
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white border-0">Explore Fan Fest →</Button>
            </Link>
          </Card>
        </section>
      </div>

      {/* Sticky Bottom Navigation */}
      <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-surface-2 px-6 py-3 flex justify-between items-center max-w-md mx-auto z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <Link href="/" className="flex flex-col items-center gap-1 text-fifa-red">
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        <Link href="/fanfest" className="flex flex-col items-center gap-1 text-ink-muted hover:text-ink-primary transition-colors">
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
