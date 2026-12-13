'use client'

import { useSyncExternalStore } from 'react'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

import { themeToggle } from '@/lib/theme'
import { cn } from '@/lib/utils'

const subscribeNever = () => () => {}

/** False on the server and while hydrating, true from then on, so the
 * first client render matches the server's. */
function useHydrated() {
  return useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  )
}

// The dApp's header control: an outline icon button, 40 px, 8 px radius.
// `rounded-[8px]`: this site's `rounded-lg` follows the shadcn radius (1rem).
const box =
  'border-sta-border bg-sta-card size-10 shrink-0 rounded-[8px] border'

/**
 * The light/dark switcher in the header, as in the dApp. The server cannot
 * know the stored theme, so until hydrated an inert box of the same size
 * holds the place: no hydration mismatch, and nothing beside it moves.
 */
export default function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const hydrated = useHydrated()

  if (!hydrated) {
    return <span aria-hidden className={cn(box, 'inline-block', className)} />
  }

  const { next, label } = themeToggle(resolvedTheme)
  const Icon = next === 'dark' ? Moon : Sun
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => setTheme(next)}
      className={cn(
        box,
        'text-sta-navy hover:bg-sta-surface focus-visible:ring-sta-blue inline-flex cursor-pointer items-center justify-center transition-colors focus-visible:ring-2 focus-visible:outline-none',
        className
      )}
    >
      <Icon aria-hidden size={18} strokeWidth={1.8} />
    </button>
  )
}
