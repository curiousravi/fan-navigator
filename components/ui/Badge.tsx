import * as React from "react"
import { twMerge } from "tailwind-merge"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'match' | 'fanfest' | 'transit' | 'free' | 'paid' | 'completed';
}

export function Badge({ className, variant = 'match', ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors focus:outline-none"
  
  const variants = {
    match: "bg-fifa-red/10 text-fifa-red",
    fanfest: "bg-green-100 text-green-800",
    transit: "bg-blue-100 text-blue-800",
    free: "bg-emerald-100 text-emerald-800",
    paid: "bg-amber-100 text-amber-800",
    completed: "bg-surface-2 text-ink-secondary",
  }

  return (
    <div className={twMerge(baseStyles, variants[variant], className)} {...props} />
  )
}
