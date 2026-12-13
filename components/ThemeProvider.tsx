'use client'

import type { ReactNode } from 'react'

import { ThemeProvider as NextThemesProvider } from 'next-themes'

/**
 * Light unless the header switcher chose dark. next-themes stores the choice
 * in localStorage and applies it before first paint.
 *
 * The settings, the default storage key (`theme`) included, are the dApp's
 * (org/dApp src/providers/app-providers.tsx). On smarttreasury.io the dApp is
 * proxied under /app on this origin, so both read the same localStorage
 * entry: a theme chosen here carries into the app, and back. Keep the two in
 * step.
 */
export default function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      disableTransitionOnChange
      enableSystem={false}
    >
      {children}
    </NextThemesProvider>
  )
}
