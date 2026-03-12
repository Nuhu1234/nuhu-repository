import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lumina Archive - Academic Dashboard',
  description: 'A beautiful glassmorphic academic dashboard for managing handouts, projects, and journals',
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script async src="https://accounts.google.com/gsi/client"></script>
      </head>
      <body className="bg-dark-900">
        {children}
      </body>
    </html>
  )
}