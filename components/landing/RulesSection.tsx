import FeatureSection from './FeatureSection'
import RollingText from './RollingText'
import { CheckIcon } from './icons'

const CYCLE = 5

const checks = [
  { label: 'Treasury active', circle: 'c26k17', bar: 'c26k18' },
  { label: 'Within the limit', circle: 'c26k19', bar: 'c26k20' },
  { label: 'Approved beneficiary', circle: 'c26k21' },
]

export default function RulesSection() {
  return (
    <FeatureSection
      id="rules"
      label="Rules"
      eyebrow="Rules"
      title="Every payment passes the same checks"
      description="Your rules live in the treasury's policy contract. They are checked at the moment each payment is sent, scheduled ones included."
      points={[
        'Pause or freeze stops every payment',
        'A limit per payment for each token',
        'Only approved beneficiaries can receive funds',
      ]}
    >
      <div
        role="img"
        aria-label="A payment passes three checks, one after the other, then it is sent"
        className="flex w-full flex-col gap-7"
      >
        <div className="border-sta-line flex items-end justify-between gap-4 border-b pb-[22px]">
          <span className="flex flex-col gap-1.5">
            <span className="text-sta-navy text-[28px] font-semibold tracking-[-0.01em] tabular-nums sm:text-[32px]">
              3,480.00 USDC
            </span>
            <span className="text-sta-muted flex gap-2.5 text-[14px]">
              <span>To</span>
              <span className="text-sta-navy font-medium">Sarah Johnson</span>
              <span>Scheduled</span>
            </span>
          </span>
          <span className="text-[18px] font-semibold">
            <RollingText
              items={[
                { text: 'Checking', className: 'text-sta-muted' },
                { text: 'Sent', className: 'text-sta-green' },
                { text: 'Checking', className: 'text-sta-muted' },
              ]}
              keyframes="c26k16"
              duration={CYCLE}
              align="right"
              tabular={false}
            />
          </span>
        </div>
        <div className="flex">
          {checks.map((check) => (
            <CheckStep key={check.label} {...check} />
          ))}
        </div>
      </div>
    </FeatureSection>
  )
}

function CheckStep({
  label,
  circle,
  bar,
}: {
  label: string
  /** Keyframes swapping the empty circle for the ticked one and back. */
  circle: string
  /** Keyframes filling the line to the next step. */
  bar?: string
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3">
      <div className="flex items-center">
        <span className="inline-block size-7 flex-none overflow-hidden">
          <span
            data-odo=""
            className="block"
            style={{ animation: `${circle} ${CYCLE}s infinite` }}
          >
            <EmptyCircle />
            <span className="bg-sta-fill flex size-7 items-center justify-center rounded-full text-white">
              <CheckIcon size={15} />
            </span>
            <EmptyCircle />
          </span>
        </span>
        {bar && (
          <span className="bg-sta-line relative mx-1.5 h-0.5 flex-1 overflow-hidden rounded-[1px]">
            <span
              data-odo=""
              className="bg-sta-fill absolute inset-0 origin-left"
              // The keyframes animate `transform`; Tailwind's scale-x-* would
              // set the separate `scale` property and keep the bar empty.
              style={{
                transform: 'scaleX(0)',
                animation: `${bar} ${CYCLE}s infinite`,
              }}
            />
          </span>
        )}
      </div>
      <span className="text-sta-navy pr-4 text-[16px] leading-[1.35] font-semibold">
        {label}
      </span>
    </div>
  )
}

function EmptyCircle() {
  return (
    <span className="border-sta-ring bg-sta-card box-border block size-7 rounded-full border-2" />
  )
}
