"use client"
import * as React from "react"
import { twMerge } from "tailwind-merge"

export type CategoryFilter = 'all' | 'music' | 'food' | 'skills' | 'viewing' | 'culture' | 'family'

interface ActivityFilterProps {
  selected: CategoryFilter
  onChange: (category: CategoryFilter) => void
}

const CATEGORIES: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'music', label: 'Music' },
  { id: 'food', label: 'Food' },
  { id: 'skills', label: 'Skills' },
  { id: 'viewing', label: 'Viewing' },
  { id: 'culture', label: 'Culture' },
  { id: 'family', label: 'Family' },
]

export function ActivityFilter({ selected, onChange }: ActivityFilterProps) {
  return (
    <div className="flex overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar gap-2 mb-6">
      {CATEGORIES.map(cat => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={twMerge(
            "whitespace-nowrap px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors border cursor-pointer",
            selected === cat.id
              ? "bg-ink-primary text-white border-ink-primary"
              : "bg-white text-ink-secondary border-surface-2 hover:bg-surface-1"
          )}
        >
          {cat.label}
        </button>
      ))}
    </div>
  )
}
