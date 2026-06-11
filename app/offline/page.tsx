"use client"
import * as React from "react"
import { WifiOff } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { PlanTimeline } from "@/components/plan/PlanTimeline"
import { FAN_FEST_VENUE } from "@/lib/data/fanfest"
import { TORONTO_MATCHES } from "@/lib/data/matches"

export default function OfflinePage() {
  const handleRetry = () => {
    window.location.reload()
  }

  return (
    <main className="min-h-screen bg-surface-1 pb-24">
      <div className="bg-ink-primary text-white p-6 pt-12 pb-8 rounded-b-3xl mb-6 shadow-md text-center">
        <WifiOff className="w-12 h-12 mx-auto mb-4 text-white/50" />
        <h1 className="text-[20px] font-bold mb-2">{"You're offline"}</h1>
        <p className="text-[13px] opacity-80 max-w-[280px] mx-auto">
          Your saved plan is still available below.
        </p>
        <Button 
          variant="secondary" 
          className="mt-6 border-white/20 text-white hover:bg-white/10"
          onClick={handleRetry}
        >
          Try again
        </Button>
      </div>

      <div className="px-4 max-w-md mx-auto space-y-8">
        <section>
          <h2 className="text-[17px] font-bold text-ink-primary mb-4">Your Saved Plan</h2>
          <PlanTimeline />
        </section>

        <section className="bg-white p-6 rounded-xl border border-surface-2 mt-8 shadow-sm">
          <h2 className="text-[14px] font-bold text-ink-primary mb-3">Manual Navigation</h2>
          <p className="text-[12px] text-ink-muted mb-4 leading-relaxed">
            Since you are offline, map deep-links might not work. Here are the key addresses:
          </p>
          <div className="space-y-4">
            <div>
              <p className="text-[13px] font-bold text-ink-primary">Toronto Stadium</p>
              <p className="text-[12px] text-ink-secondary">{TORONTO_MATCHES[0].venue_address}</p>
            </div>
            <div>
              <p className="text-[13px] font-bold text-ink-primary">FIFA Fan Fest</p>
              <p className="text-[12px] text-ink-secondary">{FAN_FEST_VENUE.address}</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
