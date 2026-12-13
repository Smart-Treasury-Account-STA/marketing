import type { Metadata } from 'next'

import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'

import { Analytics } from '@vercel/analytics/next'

import ThemeProvider from '@/components/ThemeProvider'

import './globals.css'

const plexSans = IBM_Plex_Sans({
  variable: '--font-plex-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

const plexMono = IBM_Plex_Mono({
  variable: '--font-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  title: 'Smart Treasury Account',
  description: 'Secure, policy-driven treasury operations for Web3',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // suppressHydrationWarning: next-themes sets the theme class on <html>
    // before React hydrates.
    <html
      lang="en"
      suppressHydrationWarning
      // scroll-pt: in-page anchors land below the sticky 73px landing header.
      className={`${plexSans.variable} ${plexMono.variable} h-full scroll-pt-[73px] antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
