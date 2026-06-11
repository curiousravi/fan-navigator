"use client"
import * as React from "react"
import { Check, Plus } from "lucide-react"
import { Button } from "../ui/Button"
import { usePlan } from "@/hooks/usePlan"
import type { PlanItem } from "@/lib/types"

interface AddToPlanButtonProps {
  item: Omit<PlanItem, 'id'>
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function AddToPlanButton({ item, variant = 'ghost', size = 'sm', className }: AddToPlanButtonProps) {
  const { items, addItem } = usePlan()
  const isAdded = items.some(i => i.ref_id === item.ref_id)

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!isAdded) {
      // polyfill randomUUID just in case
      const id = typeof crypto !== 'undefined' && crypto.randomUUID 
        ? crypto.randomUUID() 
        : Math.random().toString(36).slice(2)
      addItem({ ...item, id })
    }
  }

  return (
    <Button
      variant={isAdded ? 'ghost' : variant}
      size={size}
      className={className}
      onClick={handleClick}
      disabled={isAdded}
    >
      {isAdded ? (
        <>
          <Check className="mr-2 h-4 w-4 text-green-600" />
          <span className="text-green-700">In your plan</span>
        </>
      ) : (
        <>
          <Plus className="mr-2 h-4 w-4" />
          Add to Plan
        </>
      )}
    </Button>
  )
}
