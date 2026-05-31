import type { Metadata } from 'next'
import { SalonProvider } from '@/context/SalonContext'
import './globals.css'

export const metadata: Metadata = {
  title: 'Maison Aurelle — Private Digital Salon',
  description:
    'A private digital journey through rare jewels, heritage, and light. By invitation only.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="overflow-hidden">
      <body className="overflow-hidden bg-aurelle-black">
        <SalonProvider>{children}</SalonProvider>
      </body>
    </html>
  )
}
