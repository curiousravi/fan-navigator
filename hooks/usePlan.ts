"use client"
import { useState, useEffect } from "react"
import type { PlanItem } from "@/lib/types"

export function usePlan() {
  const [items, setItems] = useState<PlanItem[]>([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem('fan_navigator_plan_v1')
      if (stored) {
        setItems(JSON.parse(stored))
      }
    } catch (e) {
      console.warn("Failed to read plan from localStorage", e)
    }
  }, [])

  const saveItems = (newItems: PlanItem[]) => {
    setItems(newItems)
    try {
      localStorage.setItem('fan_navigator_plan_v1', JSON.stringify(newItems))
    } catch (e) {
      console.warn("Failed to write plan to localStorage", e)
    }
  }

  const addItem = (item: PlanItem) => {
    if (items.some(i => i.ref_id === item.ref_id)) return
    const newItems = [...items, item]
    saveItems(newItems)
  }

  const removeItem = (id: string) => {
    saveItems(items.filter(i => i.id !== id))
  }

  const updateTime = (id: string, time_start: string) => {
    saveItems(items.map(i => i.id === id ? { ...i, time_start } : i))
  }

  const clearPlan = () => {
    saveItems([])
  }

  const sortedItems = [...items].sort((a, b) => {
    if (!a.time_start) return 1
    if (!b.time_start) return -1
    return a.time_start.localeCompare(b.time_start)
  })

  return { items: sortedItems, addItem, removeItem, updateTime, clearPlan }
}
