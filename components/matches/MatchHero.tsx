"use client"
import * as React from "react"
import { format, parseISO } from "date-fns"
import { Badge } from "../ui/Badge"
import type { Match } from "@/lib/types"

function countryFlag(code: string): string {
  if (code === 'XX') return '🏁';
  return [...code.toUpperCase()]
    .map(c => String.fromCodePoint(c.charCodeAt(0) + 127397))
    .join('');
}

export function MatchHero({ match }: { match: Match }) {
  const date = parseISO(match.date)
  
  return (
    <div className="bg-fifa-dark text-white rounded-2xl p-6 mb-6 shadow-md bg-gradient-to-br from-fifa-red to-fifa-dark relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl pointer-events-none" />

      <div className="flex justify-between items-center mb-8 relative z-10">
        {match.group && <Badge variant="match" className="bg-white/20 text-white border-0">{match.group}</Badge>}
        <span className="text-[13px] font-medium text-white/90">
          {format(date, 'EEEE, MMMM d, yyyy')} • {match.kickoff_et}
        </span>
      </div>

      <div className="flex justify-between items-center px-2 sm:px-8 relative z-10">
        <div className="flex flex-col items-center gap-3 w-5/12">
          <span className="text-6xl drop-shadow-md">{countryFlag(match.team1_code)}</span>
          <span className="font-bold text-center leading-tight sm:text-lg">{match.team1}</span>
        </div>
        
        <div className="text-2xl font-black text-white/50 w-2/12 text-center italic">VS</div>
        
        <div className="flex flex-col items-center gap-3 w-5/12">
          <span className="text-6xl drop-shadow-md">{countryFlag(match.team2_code)}</span>
          <span className="font-bold text-center leading-tight sm:text-lg">{match.team2}</span>
        </div>
      </div>
    </div>
  )
}
