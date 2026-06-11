"use client"
import * as React from "react"
import Link from "next/link"
import { Home, Tent, Calendar, Share2, Trash } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { PlanTimeline } from "@/components/plan/PlanTimeline"
import { usePlan } from "@/hooks/usePlan"

export default function PlanPage() {
  const { items, clearPlan } = usePlan()
  const [confirmClear, setConfirmClear] = React.useState(false)
  const [copyFeedback, setCopyFeedback] = React.useState(false)

  const handleShare = async () => {
    if (items.length === 0) return

    const text = items.map(i => `${i.time_start || 'TBD'} - ${i.name} (${i.type})`).join('\n')
    const shareData = {
      title: 'My Fan Navigator Plan',
      text: `My World Cup 2026 Plan:\n\n${text}`
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch (err) {
        console.warn('Share dismissed or failed', err)
      }
    } else {
      navigator.clipboard.writeText(shareData.text)
      setCopyFeedback(true)
      setTimeout(() => setCopyFeedback(false), 2000)
    }
  }

  return (
    <main className="min-h-screen bg-surface-1 pb-24">
      <div className="bg-white px-4 pt-12 pb-4 sticky top-0 z-40 border-b border-surface-2">
        <h1 className="text-2xl font-black text-ink-primary">My Plan</h1>
      </div>

      <div className="px-4 py-6 max-w-md mx-auto">
        <PlanTimeline />

        {items.length > 0 && (
          <div className="mt-8 space-y-4">
            <Button className="w-full" onClick={handleShare}>
              <Share2 className="w-4 h-4 mr-2" />
              {copyFeedback ? "Copied to clipboard!" : "Share My Plan"}
            </Button>
            
            {!confirmClear ? (
              <Button variant="ghost" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => setConfirmClear(true)}>
                <Trash className="w-4 h-4 mr-2" />
                Clear Plan
              </Button>
            ) : (
              <div className="bg-red-50 p-4 rounded-xl border border-red-100 flex flex-col gap-3">
                <p className="text-sm font-semibold text-red-800 text-center">Are you sure you want to clear everything?</p>
                <div className="flex gap-2">
                  <Button variant="ghost" className="flex-1 bg-white hover:bg-gray-50" onClick={() => setConfirmClear(false)}>Cancel</Button>
                  <Button variant="primary" className="flex-1 bg-red-600 hover:bg-red-700" onClick={() => { clearPlan(); setConfirmClear(false) }}>Yes, clear it</Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sticky Bottom Navigation */}
      <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-surface-2 px-6 py-3 flex justify-between items-center max-w-md mx-auto z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <Link href="/" className="flex flex-col items-center gap-1 text-ink-muted hover:text-ink-primary transition-colors">
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        <Link href="/fanfest" className="flex flex-col items-center gap-1 text-ink-muted hover:text-ink-primary transition-colors">
          <Tent className="w-6 h-6" />
          <span className="text-[10px] font-medium">Fan Fest</span>
        </Link>
        <Link href="/plan" className="flex flex-col items-center gap-1 text-fifa-red">
          <Calendar className="w-6 h-6" />
          <span className="text-[10px] font-medium">My Plan</span>
        </Link>
      </nav>
    </main>
  )
}
