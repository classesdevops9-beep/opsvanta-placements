import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'Opsvanta Placements — Get Placed. Guaranteed.',
  description:
    'Register today and get placed in a security guard, factory, packing, or driver job near you. 1-year placement bond guaranteed. Pay only ₹499.',
  keywords: 'job, naukri, security guard job, factory job, packing job, driver job, opsvanta placements, placement, ludhiana',
  openGraph: {
    title: 'Opsvanta Placements — Get Placed. Guaranteed.',
    description: '1-year job placement bond. Pay ₹499 and get placed.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-white antialiased">{children}</body>
    </html>
  )
}
