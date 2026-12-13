import { cn } from '@/lib/utils'

export type RollingItem = string | { text: string; className?: string }

type RollingTextProps = {
  /**
   * Lines shown in turn, one line tall each. The last line repeats the first
   * so the loop restarts without a visible jump.
   */
  items: RollingItem[]
  /** A `c26k*` keyframes rule from app/globals.css. */
  keyframes: string
  /** Seconds. */
  duration: number
  /** Seconds. */
  delay?: number
  align?: 'left' | 'right' | 'center'
  /** Tabular figures, so digits do not shift as the value rolls. */
  tabular?: boolean
}

const alignClass = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center',
} as const

/**
 * Rolling "odometer" text: a one-line window over a column of lines that a
 * keyframes animation slides up. The window is as wide as the longest line.
 */
export default function RollingText({
  items,
  keyframes,
  duration,
  delay = 0,
  align = 'left',
  tabular = true,
}: RollingTextProps) {
  return (
    <span
      className={cn(
        'inline-block h-[1.2em] overflow-hidden align-top leading-[1.2em]',
        tabular && 'tabular-nums'
      )}
    >
      <span
        data-odo=""
        className="block"
        style={{
          transform: 'translateY(0)',
          animation: `${keyframes} ${duration}s ${delay}s infinite`,
        }}
      >
        {items.map((item, index) => {
          const { text, className } =
            typeof item === 'string'
              ? { text: item, className: undefined }
              : item
          return (
            <span
              key={index}
              className={cn(
                'block h-[1.2em] whitespace-nowrap',
                alignClass[align],
                className
              )}
            >
              {text}
            </span>
          )
        })}
      </span>
    </span>
  )
}
