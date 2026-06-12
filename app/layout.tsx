import type { Metadata } from 'next'
import { Playfair_Display, Manrope } from 'next/font/google'
import './globals.css'

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair-display',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-manrope-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Anytime Car Rental — Rodrigues Island',
  description: 'Experience Rodrigues Island with the grace of a bespoke concierge service. Premium luxury car rentals since 1994.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${manrope.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  )
}
