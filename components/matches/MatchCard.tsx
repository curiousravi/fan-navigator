"use client"
import * as React from "react"
import { format, parseISO, isAfter, isToday, differenceInDays, startOfDay } from "date-fns"
import { useRouter } from "next/navigation"
import { Card } from "../ui/Card"
import { Badge } from "../ui/Badge"
import type { Match } from "@/lib/types"

function countryFlag(code: string): string {
  if (code === 'XX') return '🏁';
  return [...code.toUpperCase()]
    .map(c => String.fromCodePoint(c.charCodeAt(0) + 127397))
    .join('');
}

export function MatchCard({ match }: { match: Match }) {
  const router = useRouter()
  const date = parseISO(match.date)
  
  const now = new Date()
  
  const isMatchToday = isToday(date)
  const isMatchPassed = isAfter(startOfDay(now), startOfDay(date)) && !isMatchToday

  let countdownText = ""
  if (isMatchToday) {
    countdownText = "Match Day!"
  } else if (isMatchPassed) {
    countdownText = "Completed"
  } else {
    const diffDays = differenceInDays(startOfDay(date), startOfDay(now))
    countdownText = `In ${diffDays} days`
  }

  return (
    <Card 
      className="cursor-pointer hover:border-fifa-red/50 transition-colors"
      onClick={() => router.push(`/matches/${match.id}`)}
    >
      <div className="flex justify-between items-center mb-4">
        <span className="text-[13px] text-ink-muted font-medium">
          {format(date, 'EEE, MMMM d')} • {match.kickoff_et}
        </span>
        {match.group && (
          <Badge variant="completed">{match.group}</Badge>
        )}
      </div>

      <div className="flex items-center justify-between mb-5">
        <div className="flex flex-col items-center gap-1 w-2/5">
          <span className="text-4xl">{countryFlag(match.team1_code)}</span>
          <span className="font-bold text-ink-primary text-sm text-center leading-tight h-10 flex items-center">{match.team1}</span>
        </div>
        <span className="text-ink-muted text-sm font-bold opacity-50 w-1/5 text-center">VS</span>
        <div className="flex flex-col items-center gap-1 w-2/5">
          <span className="text-4xl">{countryFlag(match.team2_code)}</span>
          <span className="font-bold text-ink-primary text-sm text-center leading-tight h-10 flex items-center">{match.team2}</span>
        </div>
      </div>

      <div className="border-t border-surface-2 pt-3 flex justify-between items-center">
        {isMatchPassed ? (
          <Badge variant="completed">Completed</Badge>
        ) : isMatchToday ? (
          <Badge variant="match">Match Day</Badge>
        ) : (
          <span className="text-[13px] font-semibold text-fifa-red">{countdownText}</span>
        )}
        <span className="text-[12px] text-ink-secondary hover:text-fifa-red">Match Info →</span>
      </div>
    </Card>
  )
}
