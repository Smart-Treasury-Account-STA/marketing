import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { CheckIcon } from './icons'

type FeatureSectionProps = {
  id: string
  label: string
  eyebrow: string
  title: string
  description: string
  points: string[]
  /** Product illustration, shown next to the copy. */
  children: ReactNode
  /** Puts the illustration on the left on wide screens. */
  reverse?: boolean
  tone?: 'white' | 'surface'
}

/** Two-column section: copy with a checklist, and an illustration. */
export default function FeatureSection({
  id,
  label,
  eyebrow,
  title,
  description,
  points,
  children,
  reverse = false,
  tone = 'white',
}: FeatureSectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className={tone === 'surface' ? 'bg-sta-surface' : 'bg-sta-card'}
    >
      <div
        className={cn(
          'mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-14 px-5 py-20 sm:px-10 lg:gap-[72px] lg:py-[104px]',
          reverse && 'flex-row-reverse'
        )}
      >
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[18px]">
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h2 className="text-sta-navy m-0 text-[32px] leading-[1.15] font-semibold tracking-[-0.015em] text-balance sm:text-[40px]">
            {title}
          </h2>
          <p className="text-sta-ink m-0 text-[17px] leading-[1.6]">
            {description}
          </p>
          <ul className="mt-2 flex list-none flex-col gap-3 p-0">
            {points.map((point) => (
              <li
                key={point}
                className="text-sta-navy flex items-start gap-3 text-[16px] leading-[1.55]"
              >
                <span className="bg-sta-blue-soft text-sta-blue-strong mt-0.5 flex size-[22px] flex-none items-center justify-center rounded-full">
                  <CheckIcon size={13} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 flex-[1_1_460px]">{children}</div>
      </div>
    </section>
  )
}

export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="text-sta-blue text-[13px] font-semibold tracking-[0.08em] uppercase">
      {children}
    </span>
  )
}
