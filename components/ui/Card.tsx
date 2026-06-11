import * as React from "react"
import { twMerge } from "tailwind-merge"

export const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={twMerge("rounded-xl border border-surface-2 bg-white p-4 shadow-sm", className)}
      {...props}
    />
  )
)
Card.displayName = "Card"
