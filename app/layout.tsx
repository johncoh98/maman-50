import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Joyeux 50ème Anniversaire Maman 💕',
  description: 'Une page spéciale pour célébrer les 50 ans de maman - Quiz familial, galerie de qualités, messages d\'amour et souvenirs magiques',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
