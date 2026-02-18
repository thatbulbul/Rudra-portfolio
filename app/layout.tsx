import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rudra - Video Editor Portfolio',
  description: 'Professional video editing showreel',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
