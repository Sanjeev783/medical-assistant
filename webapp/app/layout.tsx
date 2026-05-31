import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Sidebar from '@/components/Sidebar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MediAssist AI',
  description: 'Precision Diagnostics',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex h-screen overflow-hidden bg-main-bg text-brand-text antialiased`}>
        <Sidebar />
        <main className="flex-1 flex flex-col h-screen overflow-hidden bg-white">
          <div className="flex-1 overflow-auto flex flex-col">
            {children}
          </div>
        </main>
      </body>
    </html>
  )
}
