export type Theme = 'light' | 'dark'

/**
 * What the theme switcher offers from the theme in force (next-themes'
 * `resolvedTheme`): the other theme, and the label naming that action.
 * Anything but "dark", an unread theme included, counts as light, the
 * default. Same rule as the dApp's switcher.
 */
export function themeToggle(current: string | undefined): {
  next: Theme
  label: string
} {
  return current === 'dark'
    ? { next: 'light', label: 'Switch to light theme' }
    : { next: 'dark', label: 'Switch to dark theme' }
}
