"use client"
import * as React from "react"
import { twMerge } from "tailwind-merge"
import { X } from "lucide-react"
import { Button } from "./Button"

export interface SheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export function Sheet({ isOpen, onClose, title, children }: SheetProps) {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      <div 
        className="fixed inset-0 z-50 bg-black/50 transition-opacity" 
        onClick={onClose}
        aria-hidden="true"
      />
      <div 
        className={twMerge(
          "fixed inset-x-0 bottom-0 z-50 w-full rounded-t-xl bg-white p-6 shadow-lg transition-transform duration-300 ease-in-out translate-y-0"
        )}
      >
        <div className="flex items-center justify-between mb-4">
          {title ? <h2 className="text-lg font-semibold">{title}</h2> : <div />}
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close">
            <X className="h-5 w-5" />
          </Button>
        </div>
        <div className="max-h-[80vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </>
  )
}
