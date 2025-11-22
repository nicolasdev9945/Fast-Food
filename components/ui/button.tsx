import { Slot } from '@radix-ui/react-slot'
import { clsx } from 'clsx'
import React from 'react'

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean
  variant?: 'default' | 'outline' | 'ghost'
}

export function Button({ className, asChild, variant = 'default', ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  const base = 'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors transition-transform duration-200 active:scale-95 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2'
  const variants: Record<string, string> = {
    default: 'bg-primary text-primary-foreground hover:opacity-90',
    outline: 'border bg-transparent hover:bg-secondary',
    ghost: 'bg-transparent hover:bg-secondary',
  }
  return <Comp className={clsx(base, variants[variant], className)} {...props} />
}
