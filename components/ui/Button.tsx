import * as React from "react"
import { twMerge } from "tailwind-merge"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fifa-red disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
    
    const variants = {
      primary: "bg-fifa-red text-white hover:bg-fifa-dark",
      secondary: "border border-surface-2 bg-transparent hover:bg-surface-1 text-ink-primary",
      ghost: "hover:bg-surface-1 hover:text-ink-primary text-ink-secondary",
    }
    
    const sizes = {
      sm: "h-9 px-3 text-xs",
      md: "h-11 px-4 text-sm",
      lg: "h-14 px-8 text-base",
    }

    return (
      <button
        ref={ref}
        className={twMerge(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"
