import { useId } from 'react'

type StaLogoProps = {
  width: number
  height: number
  /**
   * Accessible name. Leave it out when the logo sits next to the "STA" text,
   * which already names it; the mark is then hidden from assistive tech.
   */
  label?: string
  className?: string
}

/** The STA mark. Each instance gets its own gradient id. */
export default function StaLogo({
  width,
  height,
  label,
  className,
}: StaLogoProps) {
  const gradientId = useId()
  const fill = `url(#${gradientId})`

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 300 280"
      className={className}
      {...(label
        ? { role: 'img', 'aria-label': label }
        : { 'aria-hidden': true })}
    >
      <defs>
        <linearGradient id={gradientId} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4E9BFF" />
          <stop offset="1" stopColor="#5A48FF" />
        </linearGradient>
      </defs>
      <path
        fill={fill}
        d="M295 5H100A95 95 0 0 0 5 100V150H105V130H40V100A60 60 0 0 1 100 40H260Z"
      />
      <circle cx="150" cy="140" r="17" fill="#4E8DFF" />
      <rect x="195" y="130" width="98" height="20" rx="3" fill={fill} />
      <path
        fill={fill}
        d="M232 178H267V180A95 95 0 0 1 172 275H8L43 240H172A60 60 0 0 0 232 180Z"
      />
    </svg>
  )
}
