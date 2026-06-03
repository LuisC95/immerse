import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Immerse — Inglés invisible',
  description: 'Aprende inglés mientras disfrutas. Sin libros, sin aburrirte.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0a0809',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full">
      <body className="h-full bg-bg-deep text-white antialiased overflow-hidden">
        {children}
      </body>
    </html>
  )
}
