import type { Metadata } from 'next'
import { Geist, Manrope } from 'next/font/google'
import { NuqsProvider } from '@/providers/nuqs-provider'
import './globals.scss'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Run Energy',
  description: 'Running club website',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body className={`${geistSans.variable} ${manrope.variable} antialiased`}>
        <NuqsProvider>{children}</NuqsProvider>
      </body>
    </html>
  )
}
