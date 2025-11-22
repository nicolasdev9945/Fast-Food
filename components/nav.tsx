'use client'
import React from 'react'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { useCart } from './cart-context'
import { ModeToggle } from './mode-toggle'

export function Nav() {
  const { items } = useCart()
  const count = items.reduce((sum, i) => sum + i.quantity, 0)
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  return (
    <header className="sticky top-0 z-50 border-b backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto max-w-screen-lg px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <Link href="/" className="font-bold text-xl">Site Lanche</Link>
        <nav className="flex items-center gap-4">
          <Link href="/" className="transition-colors hover:opacity-80">Cardápio</Link>
          <Link href="/profile" className="transition-colors hover:opacity-80">Perfil</Link>
          <Link href="/cart" className="relative inline-flex items-center gap-2 rounded-md border px-3 py-2 transition-colors hover:bg-secondary">
            <ShoppingCart className="h-5 w-5" />
            <span>Carrinho</span>
            {mounted && count > 0 && (
              <span className="absolute -right-2 -top-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-primary px-1 text-xs text-primary-foreground transition-transform motion-safe:animate-pulse">{count}</span>
            )}
          </Link>
          <ModeToggle />
        </nav>
      </div>
    </header>
  )
}
