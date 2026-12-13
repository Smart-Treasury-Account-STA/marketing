import { cn } from '@/lib/utils'

import FeatureSection from './FeatureSection'
import {
  ArrowRightIcon,
  CalendarIcon,
  ChevronRightIcon,
  RepeatIcon,
  UsersIcon,
} from './icons'

const paymentTypes = [
  {
    Icon: ArrowRightIcon,
    title: 'Single payment',
    description: 'One amount to one beneficiary',
  },
  {
    Icon: UsersIcon,
    title: 'Several beneficiaries',
    description: 'Up to 20, same amount each or split a total',
  },
  {
    Icon: CalendarIcon,
    title: 'Scheduled payment',
    description: 'Paid once, on the date you choose',
  },
  {
    Icon: RepeatIcon,
    title: 'Recurring payment',
    description: 'Weekly or monthly, between two dates',
  },
]

export default function PaymentsSection() {
  return (
    <FeatureSection
      id="schedule"
      label="Pay now or later"
      eyebrow="Payments"
      title="Pay now or schedule ahead"
      description="Send to one beneficiary or up to 20 at once. Schedule a payment for a date, or repeat it every week or every month."
      points={[
        'Each payment is checked again on its date',
        'Upcoming payments are listed with the balance they need',
        'Cancel a scheduled payment at any time',
      ]}
      reverse
      tone="surface"
    >
      <div
        role="img"
        aria-label="The four payment types in STA"
        className="border-sta-line box-border w-full overflow-hidden rounded-2xl border bg-white shadow-[0_24px_48px_rgba(11,27,77,0.10)]"
      >
        <div className="border-sta-line text-sta-navy border-b px-5 py-[18px] text-[16px] font-semibold">
          New payment
        </div>
        {paymentTypes.map(({ Icon, title, description }, index) => (
          <div
            key={title}
            className={cn(
              'flex items-center gap-4 px-5 py-4',
              index > 0 && 'border-sta-line-soft border-t'
            )}
          >
            <span className="bg-sta-blue-soft text-sta-blue-strong flex size-[42px] flex-none items-center justify-center rounded-xl">
              <Icon size={20} strokeWidth={1.8} />
            </span>
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-sta-navy text-[15px] font-semibold">
                {title}
              </span>
              <span className="text-sta-muted text-[13px]">{description}</span>
            </span>
            <ChevronRightIcon size={18} className="text-sta-chevron" />
          </div>
        ))}
      </div>
    </FeatureSection>
  )
}
