import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { CartProvider } from '../components/cart-context'
import { Nav } from '../components/nav'
import { ThemeProvider } from '../components/theme-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Site Lanche',
    template: '%s · Site Lanche',
  },
  description: 'Lanches e combos deliciosos, dogs, bebidas e cupons.',
  alternates: {
    canonical: 'http://localhost:3000',
  },
  openGraph: {
    title: 'Site Lanche',
    description: 'Lanches e combos deliciosos, dogs, bebidas e cupons.',
    url: 'http://localhost:3000',
    siteName: 'Site Lanche',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Site Lanche',
    description: 'Lanches e combos deliciosos, dogs, bebidas e cupons.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <CartProvider>
            <Nav />
            <main className="mx-auto max-w-screen-lg px-4 sm:px-6 lg:px-8 py-8">{children}</main>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
