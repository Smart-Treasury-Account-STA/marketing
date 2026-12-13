import type { ReactNode, SVGProps } from 'react'

// Stroke icons from the STA design mockup (24×24 grid). All decorative: the
// text next to them carries the meaning.

type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & {
  size?: number
}

function strokeIcon(paths: ReactNode, defaultStrokeWidth: number) {
  return function Icon({ size = 20, strokeWidth, ...props }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth ?? defaultStrokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        {paths}
      </svg>
    )
  }
}

export const ArrowRightIcon = strokeIcon(<path d="M5 12h14M13 6l6 6-6 6" />, 2)

export const ChevronRightIcon = strokeIcon(<path d="m9 6 6 6-6 6" />, 2)

export const CheckIcon = strokeIcon(<path d="m5 12.5 4.5 4.5L19 7" />, 3)

export const LockIcon = strokeIcon(
  <>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </>,
  1.8
)

export const CalendarIcon = strokeIcon(
  <>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </>,
  1.8
)

export const UsersIcon = strokeIcon(
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.8c1.6.8 2.7 2.6 3 5.2" />
  </>,
  1.8
)

export const RepeatIcon = strokeIcon(
  <path d="M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4" />,
  1.8
)

export const ListIcon = strokeIcon(
  <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />,
  1.8
)

export const SlidersIcon = strokeIcon(
  <>
    <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
    <circle cx="16" cy="6" r="2" />
    <circle cx="10" cy="12" r="2" />
    <circle cx="18" cy="18" r="2" />
  </>,
  1.8
)

export const PauseIcon = strokeIcon(<path d="M9 5v14M15 5v14" />, 1.8)

export const FreezeIcon = strokeIcon(
  <path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11" />,
  1.8
)

export const ShieldCheckIcon = strokeIcon(
  <>
    <path d="M12 3 4.5 6v6c0 4.5 3.2 8 7.5 9 4.3-1 7.5-4.5 7.5-9V6z" />
    <path d="m9 12 2 2 4-4" />
  </>,
  1.8
)

export const HistoryIcon = strokeIcon(
  <>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5M12 7v5l3 3" />
  </>,
  1.8
)
